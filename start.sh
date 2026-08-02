#!/bin/bash
set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

export PATH="$HOME/.nvm/versions/node/v24.10.0/bin:$PATH"

echo "[info] Starting Solana Portfolio Tracker..."

nohup npx ts-node -P packages/plugins/tsconfig.script.json packages/plugins/scripts/serve-cache.ts > /tmp/portfolio-cache.log 2>&1 &
CACHE_PID=$!
echo "[info] Cache server started (PID: $CACHE_PID)"

sleep 3

nohup npx nx run api:serve --skip-nx-cache > /tmp/portfolio-api.log 2>&1 &
API_PID=$!
echo "[info] API server started (PID: $API_PID)"

sleep 5

echo "[info] Cache server: $(ss -tlnp | grep 3000 | head -1)"
echo "[info] API server: $(ss -tlnp | grep 8080 | head -1)"
echo "[info] API ready at http://localhost:8080"
echo "[info] Healthcheck: curl http://localhost:8080/run/health"
echo "[info] Portfolio: curl http://localhost:8080/run/portfolio/<ADDRESS>"

wait