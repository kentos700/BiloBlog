import os
import sys
import threading
import time
import webbrowser
from pathlib import Path


def project_root():
    if getattr(sys, "frozen", False):
        return Path(getattr(sys, "_MEIPASS", Path(sys.executable).resolve().parent))
    return Path(__file__).resolve().parent


ROOT = project_root()
BACKEND_DIR = ROOT / "backend"

sys.path.insert(0, str(BACKEND_DIR))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")


def open_browser():
    time.sleep(2)
    webbrowser.open("http://127.0.0.1:8000/")


def main():
    os.chdir(BACKEND_DIR)
    (BACKEND_DIR / "media").mkdir(exist_ok=True)

    import django
    from django.core.management import call_command

    django.setup()
    call_command("migrate", interactive=False, verbosity=0)
    call_command("seed_demo", verbosity=0)

    threading.Thread(target=open_browser, daemon=True).start()
    call_command("runserver", "127.0.0.1:8000", use_reloader=False)


if __name__ == "__main__":
    main()
