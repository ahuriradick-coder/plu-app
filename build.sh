#!/usr/bin/env bash
set -e
echo "=== Building frontend ==="
cd frontend
npm ci
npm run build
cd ..
echo "=== Installing backend ==="
cd backend
npm ci
echo "=== Build complete ==="