"""Serve this checkout on loopback and run the browser verification."""
import platform
import subprocess
import sys
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass

def main():
    channel = sys.argv[1] if len(sys.argv) > 1 else 'chrome'
    if channel not in ('chrome', 'msedge'):
        raise SystemExit('Use chrome or msedge')
    root = Path(__file__).resolve().parents[1]
    print(f'Python {platform.python_version()} | {platform.system()} {platform.release()} {platform.machine()} | http.server', flush=True)
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(root))) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            origin = 'http://127.0.0.1:%s/' % server.server_port
            result = subprocess.run(['node', 'tests/browser.cjs', channel, origin], cwd=root)
        finally:
            server.shutdown()
            thread.join()
        raise SystemExit(result.returncode)

if __name__ == '__main__':
    main()
