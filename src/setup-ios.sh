#!/bin/bash

# Hearth iOS Setup Script
# This script automates the setup process for running in Xcode

echo "🏠 Hearth iOS Setup"
echo "===================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js detected: $(node --version)"

# Check if we're on macOS
if [[ "$OSTYPE" != "darwin"* ]]; then
    echo "❌ This script requires macOS to use Xcode"
    exit 1
fi

echo "✅ Running on macOS"

# Check if Xcode is installed
if ! command -v xcodebuild &> /dev/null
then
    echo "❌ Xcode is not installed"
    echo "Please install Xcode from the App Store"
    exit 1
fi

echo "✅ Xcode detected"

# Check if CocoaPods is installed
if ! command -v pod &> /dev/null
then
    echo "⚠️  CocoaPods not found"
    echo "Installing CocoaPods..."
    sudo gem install cocoapods
fi

echo "✅ CocoaPods ready"
echo ""

# Step 1: Install dependencies
echo "📦 Step 1: Installing Node dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ npm install failed"
    exit 1
fi
echo "✅ Dependencies installed"
echo ""

# Step 2: Build React app
echo "🔨 Step 2: Building React app..."
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi
echo "✅ React app built"
echo ""

# Step 3: Add iOS platform (if not already added)
if [ ! -d "ios" ]; then
    echo "📱 Step 3: Adding iOS platform..."
    npx cap add ios
    if [ $? -ne 0 ]; then
        echo "❌ Failed to add iOS platform"
        exit 1
    fi
    echo "✅ iOS platform added"
else
    echo "✅ iOS platform already exists"
fi
echo ""

# Step 4: Install CocoaPods dependencies
echo "☕ Step 4: Installing CocoaPods dependencies..."
cd ios/App
pod install
if [ $? -ne 0 ]; then
    echo "❌ CocoaPods install failed"
    exit 1
fi
cd ../..
echo "✅ CocoaPods installed"
echo ""

# Step 5: Sync to iOS
echo "🔄 Step 5: Syncing to iOS..."
npx cap sync ios
if [ $? -ne 0 ]; then
    echo "❌ Sync failed"
    exit 1
fi
echo "✅ Synced to iOS"
echo ""

# Success!
echo "🎉 Setup Complete!"
echo ""
echo "Next steps:"
echo "1. The script will now open Xcode"
echo "2. Select an iPhone simulator from the device dropdown"
echo "3. Click the ▶️ Play button to run"
echo ""
read -p "Press Enter to open Xcode..."

npx cap open ios

echo ""
echo "✅ All done! Your Hearth app should now be running in Xcode."
echo ""
echo "To rebuild after making changes:"
echo "  npm run ios:run"
echo ""
echo "For detailed instructions, see:"
echo "  - README-XCODE.md (quick start)"
echo "  - XCODE-SETUP.md (full guide)"
echo "  - SETUP-CHECKLIST.md (step-by-step)"
