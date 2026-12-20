#!/bin/sh
set -eu

case "${GOOGLE_CLIENT_ID:-}" in
    ''|*[!a-zA-Z0-9._-]*)
        echo "GOOGLE_CLIENT_ID must be a non-empty Google OAuth client ID" >&2
        exit 1
        ;;
esac
