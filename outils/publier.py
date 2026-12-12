#!/usr/bin/env python3
"""publier.py

Construit le site (mkdocs build --strict) et le copie sur ton propre
serveur web avec rsync. Repris de src/publish.py de Slovingo : même
fichier deploy.json, mêmes options, mêmes garde-fous.

Destination = remote_root + url_path de deploy.json, par exemple
/var/www/lslinux.org/htdocs + /circuits/. Le site n'utilise que des
liens relatifs : il marche à n'importe quelle adresse, sans rien
changer dans mkdocs.yml.

Sécurité : par défaut c'est un ESSAI À BLANC (rsync --dry-run) qui
affiche seulement ce qui changerait. Ajouter --execute pour envoyer
vraiment. Rien n'est envoyé sans ce drapeau explicite.

rsync est un outil Linux/macOS (WSL sous Windows).

Cas particulier, "host" à "localhost" ou "lan" dans deploy.json : au
lieu d'envoyer, on sert le site construit directement depuis le disque
avec un petit serveur HTTP Python (port 8000, ou la clé "port" de
deploy.json). Pas besoin de --execute (rien ne part nulle part) ni de
rsync. Ctrl+C arrête le serveur.

  - "localhost" : écoute sur 127.0.0.1, visible de cette machine seule.
  - "lan" : écoute sur 0.0.0.0, visible de tout appareil du même
    Wi-Fi (un téléphone, une tablette) à l'adresse IP locale affichée
    au démarrage. IMPORTANT : le service worker (le mode hors ligne de
    l'appli installée) ne s'active que sur une origine sûre (https, ou
    "localhost"). Une adresse http://192.168.x.x:port n'en est pas une :
    « Ajouter à l'écran d'accueil » marche, mais sans hors ligne, sauf à
    déclarer l'adresse sûre sur le téléphone (Android/Chrome :
    chrome://flags/#unsafely-treat-insecure-origin-as-secure ; rien
    d'équivalent sur iPhone). Sur un vrai serveur, mets-le en https.

Usage (depuis la racine du dépôt ; --deploy-config vaut ./deploy.json
par défaut, voir deploy.example.json) :
    # Essai à blanc : construit et montre ce qui serait envoyé
    python3 outils/publier.py

    # Pour de vrai
    python3 outils/publier.py --execute

    # Récupérer d'abord la dernière version du dépôt (git pull --ff-only)
    python3 outils/publier.py --pull --execute

    # Supprimer aussi, sur le serveur, les fichiers qui n'existent plus
    python3 outils/publier.py --execute --delete
"""

from __future__ import annotations

import argparse
import functools
import http.server
import json
import shutil
import socket
import subprocess
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent


def build_rsync_command(
    site_dir: Path, deploy_cfg: dict, execute: bool, delete: bool
) -> list[str]:
    """Ligne de commande rsync : site_dir/ vers user@host:remote_root+url_path.

    execute=False ajoute --dry-run (rien n'est envoyé) ; delete=True ajoute
    --delete (efface côté serveur ce qui n'existe plus localement).
    """
    remote_root = deploy_cfg["remote_root"].rstrip("/")
    url_path = "/" + deploy_cfg.get("url_path", "/circuits/").strip("/") + "/"
    url_path = url_path.replace("//", "/")
    target = f"{deploy_cfg['user']}@{deploy_cfg['host']}:{remote_root}{url_path}"

    ssh_cmd = f"ssh -p {deploy_cfg.get('ssh_port', 22)}"
    if deploy_cfg.get("identity_file"):
        ssh_cmd += f" -i {deploy_cfg['identity_file']}"

    cmd = ["rsync", "-avz", "-e", ssh_cmd]
    if delete:
        cmd.append("--delete")
    if not execute:
        cmd.append("--dry-run")
    cmd.append(f"{site_dir}/")
    cmd.append(target)
    return cmd


def pull_repo() -> bool:
    """`git pull --ff-only` dans le dépôt : jamais de fusion ni de conflit à
    moitié résolu avant une publication. En cas d'échec, on n'envoie rien."""
    if shutil.which("git") is None:
        print("Erreur : git introuvable, impossible d'utiliser --pull.", file=sys.stderr)
        return False
    cmd = ["git", "-C", str(RACINE), "pull", "--ff-only"]
    print(f"$ {' '.join(cmd)}")
    result = subprocess.run(cmd)
    if result.returncode != 0:
        print(f"Erreur : git pull a échoué (code {result.returncode}).", file=sys.stderr)
        return False
    return True


def run_build(site_dir: Path) -> None:
    """mkdocs build --strict : un lien cassé arrête tout avant l'envoi."""
    cmd = [sys.executable, "-m", "mkdocs", "build", "--strict", "--clean",
           "-f", str(RACINE / "mkdocs.yml"), "-d", str(site_dir)]
    print(f"$ {' '.join(cmd)}")
    result = subprocess.run(cmd)
    if result.returncode != 0:
        print("Erreur : la construction du site a échoué, rien n'est envoyé.", file=sys.stderr)
        print("(MkDocs installé ? pip install -r requirements.txt)", file=sys.stderr)
        sys.exit(result.returncode)


def local_ip() -> str | None:
    """Adresse IP locale probable (celle qu'un téléphone du même Wi-Fi
    utiliserait). N'envoie rien : le « connect » UDP demande juste au
    système par quelle adresse il passerait."""
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("8.8.8.8", 80))
            return s.getsockname()[0]
    except OSError:
        return None


def serve_locally(site_dir: Path, port: int, expose_lan: bool) -> None:
    """Sert le site construit en HTTP simple, à la place de rsync."""
    if not site_dir.is_dir():
        print(f"Erreur : {site_dir} n'existe pas, construis-le d'abord (sans --skip-build).", file=sys.stderr)
        sys.exit(1)

    bind_addr = "0.0.0.0" if expose_lan else "127.0.0.1"
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(site_dir))
    with http.server.ThreadingHTTPServer((bind_addr, port), handler) as httpd:
        if expose_lan:
            ip = local_ip()
            if ip:
                print(f"Site servi sur http://{ip}:{port}/ : visible de tout appareil de ce Wi-Fi.")
            else:
                print(f"Site servi sur le port {port} : adresse IP locale introuvable, vérifie-la toi-même (ip addr / ifconfig).")
            print("Le mode hors ligne demande une origine sûre, ce que cette adresse http:// n'est pas : voir l'aide en tête de publier.py.")
        else:
            print(f"Site servi sur http://localhost:{port}/")
        print("Ctrl+C pour arrêter.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nArrêté.")


def main() -> None:
    parser = argparse.ArgumentParser(description="Construire le site et le copier sur ton serveur avec rsync.")
    parser.add_argument(
        "--deploy-config", type=Path, default=RACINE / "deploy.json",
        help="Chemin de deploy.json, voir deploy.example.json (défaut : ./deploy.json)",
    )
    parser.add_argument(
        "--site-dir", type=Path, default=RACINE / "site",
        help="Dossier où construire le site (défaut : ./site)",
    )
    parser.add_argument(
        "--execute", action="store_true",
        help="Envoyer pour de vrai (défaut : essai à blanc, rien n'est envoyé)",
    )
    parser.add_argument(
        "--delete", action="store_true",
        help="Effacer aussi sur le serveur les fichiers qui n'existent plus localement",
    )
    parser.add_argument(
        "--skip-build", action="store_true",
        help="Envoyer site/ tel quel, sans reconstruire",
    )
    parser.add_argument(
        "--pull", action="store_true",
        help="git pull --ff-only avant de construire (s'arrête en cas d'échec ; incompatible avec --skip-build)",
    )
    args = parser.parse_args()

    if args.pull and args.skip_build:
        parser.error("--pull et --skip-build ensemble n'ont pas de sens : les changements récupérés ne seraient pas dans site/.")

    if not args.deploy_config.is_file():
        print(f"Erreur : {args.deploy_config} introuvable. Copie deploy.example.json en deploy.json et remplis-le.", file=sys.stderr)
        sys.exit(1)
    with args.deploy_config.open(encoding="utf-8") as f:
        deploy_cfg = json.load(f)

    host = deploy_cfg.get("host")
    serve_local = host in ("localhost", "lan")

    if not serve_local and shutil.which("rsync") is None:
        print("Erreur : rsync introuvable. Sous Windows, lance ce script depuis WSL.", file=sys.stderr)
        sys.exit(1)

    if args.pull and not pull_repo():
        sys.exit(1)

    site_dir = args.site_dir.resolve()
    if not args.skip_build:
        run_build(site_dir)
        print()

    if serve_local:
        serve_locally(site_dir, deploy_cfg.get("port", 8000), expose_lan=(host == "lan"))
        return

    if not args.execute:
        print("Essai à blanc : rien ne sera envoyé. Relance avec --execute pour publier.")

    cmd = build_rsync_command(site_dir, deploy_cfg, args.execute, args.delete)
    print(f"$ {' '.join(cmd)}")
    result = subprocess.run(cmd)
    if result.returncode != 0:
        print(f"Erreur : rsync a échoué (code {result.returncode}).", file=sys.stderr)
        sys.exit(result.returncode)


if __name__ == "__main__":
    main()
