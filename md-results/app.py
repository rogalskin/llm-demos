#!/usr/bin/env python3
"""Serve the Maryland election results website using only the Python standard library."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


SITE_DIRECTORY = Path(__file__).resolve().parent


def main():
    parser = argparse.ArgumentParser(description="Run the Maryland election results website.")
    parser.add_argument("--host", default="127.0.0.1", help="Host address to bind to.")
    parser.add_argument("--port", type=int, default=8000, help="Port to listen on.")
    args = parser.parse_args()

    handler = partial(SimpleHTTPRequestHandler, directory=str(SITE_DIRECTORY))
    with ThreadingHTTPServer((args.host, args.port), handler) as server:
        print(f"Serving Maryland election results at http://{args.host}:{args.port}/")
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")


if __name__ == "__main__":
    main()
