#!/bin/sh
set -eu

case "${GOOGLE_CLIENT_ID:-}" in
    ''|*[!a-zA-Z0-9._-]*)
        echo "GOOGLE_CLIENT_ID must be a non-empty Google OAuth client ID" >&2
        exit 1
        ;;
esac

case "${API_BASE_URL:-}" in
    *[!a-zA-Z0-9._:/-]*|//*) ;;
    /*|http://?*|https://?*) exit 0 ;;
esac

echo "API_BASE_URL must be an absolute HTTP(S) URL or a root-relative path" >&2
exit 1
