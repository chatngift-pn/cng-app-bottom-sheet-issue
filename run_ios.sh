#!/bin/bash

echo "🧹 Nuclear clean for React Native with Yarn..."
pkill -f node

# Clear all possible cache locations
# rm -rf node_modules
rm -rf ios/Pods
rm -rf ios/Podfile.lock
rm -rf ios/build
rm -rf ~/Library/Developer/Xcode/DerivedData
rm -rf ~/.metro
rm -rf /tmp/metro-*
rm -rf /tmp/haste-map-*
rm -rf /tmp/react-native-*

# Clear watchman
watchman watch-del-all || true

# Clear Yarn cache
yarn cache clean

# Reinstall with Yarn
echo "📦 Reinstalling dependencies with Yarn..."
yarn install

echo "📱 Installing iOS dependencies..."
cd ios && pod install && cd ..

echo "🚀 Starting React Native..."
yarn start --reset-cache