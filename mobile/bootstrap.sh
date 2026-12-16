#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if [ -e native ]; then echo "native already exists; preserve your work and update manually."; exit 1; fi
npx --yes create-expo-app@latest native --template blank-typescript --yes
cp source/App.tsx source/app.json source/eas.json native/
cp source/.env.example native/.env.example
cd native
npx expo install @supabase/supabase-js @react-native-async-storage/async-storage react-native-url-polyfill react-native-safe-area-context
npx expo install --check
echo "Demo mode works without database configuration. Copy .env.example to .env only for the confirmed app database."
echo "Run npx expo start; verify the generated dependency lockfile before a production build."
