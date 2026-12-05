"""Sert dist/ comme Netlify le fera : la réécriture `/app/*` → `/app/index.html`.

Sans elle, toute adresse profonde renvoie une 404 et l'on croit à tort que
l'application est cassée (REPRISE.md §7).
"""
import http.server, os, sys

RACINE = sys.argv[1]
PORT = int(sys.argv[2])

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=RACINE, **k)
    def translate_path(self, path):
        chemin = super().translate_path(path.split('?')[0])
        if not os.path.exists(chemin) and path.startswith('/app/'):
            return os.path.join(RACINE, 'app', 'index.html')
        return chemin
    def log_message(self, *a):
        pass

http.server.ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
