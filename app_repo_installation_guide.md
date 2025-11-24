Hearth – Full Setup Guide 

This project is a React + Vite web app that is wrapped into a native iOS app using Capacitor.
Follow these steps to install dependencies, run the web app, build it, sync with Capacitor, and run it on the iOS Simulator through Xcode.

🚀 1. Prerequisites

Before you begin, install the following tools:

✔ Node.js (v18+ recommended)

Download from:
https://nodejs.org

Verify installation:

node -v
npm -v

✔ Homebrew (required for CocoaPods)

Install Homebrew on macOS:

/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"


Add Homebrew to path:

echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"

✔ Xcode (latest version)

Install from the App Store.

Also install Xcode Command Line Tools:

xcode-select --install

✔ CocoaPods (required for iOS native dependencies)
brew install cocoapods


Verify:

pod --version
# Should NOT use system Ruby
which pod
# Should show: /opt/homebrew/bin/pod

🧰 2. Clone the Repository
git clone <REPO_URL>
cd <project-folder>


Replace <project-folder> with the folder containing:

src/
index.html
package.json
vite.config.ts


This project does NOT include an ios/ folder yet — you will generate it.

📦 3. Install JavaScript Dependencies
npm install


This installs React, Vite, and all project dependencies.

🛠 4. Install Capacitor
npm install @capacitor/core @capacitor/cli

⚙️ 5. Initialize Capacitor

Run:

npx cap init


Provide:

App Name: Hearth

App ID: com.hearth.app
(or your own bundle ID)

When asked for the web directory, enter:

dist

🏗 6. Add iOS Platform

This generates a fully working Xcode project.

npm run build
npx cap add ios


This creates:

ios/
 └── App/
      ├── AppDelegate.swift
      ├── App.xcworkspace
      ├── Podfile
      ├── public/
      └── ...

🔧 7. Install iOS Native Dependencies
cd ios/App
pod install
cd ../..


This installs Capacitor native plugins and prepares Xcode for building.

🔁 8. Sync Web Code to iOS

Every time you update your React app, run:

npm run build
npx cap sync ios


This copies your web build into:

ios/App/App/public/

▶️ 9. Run the App on iOS Simulator

Open the iOS project in Xcode:

npx cap open ios


In Xcode:

Select a simulator (e.g., iPhone 15 Pro)

Ensure scheme is set to App

Press Run (▶)

Your React app will now run as a native iOS app.

🌐 10. Run the Web App (Development Mode)
npm run dev


This launches the Vite dev server at:

http://localhost:5173

🚨 Troubleshooting
❗ “pod install” fails or shows Ruby 2.6 errors

You're using system Ruby.

Fix:

brew install cocoapods
which pod   # must show /opt/homebrew/bin/pod


Delete old pod:

sudo rm /usr/local/bin/pod


Restart Terminal.

❗ Xcode shows blank project

You opened .xcodeproj.

Always open:

ios/App/App.xcworkspace

❗ iOS folder missing / corrupted
rm -rf ios
npx cap add ios
npm run build
npx cap sync ios

❗ White screen in simulator

Run:

npm run build
npx cap sync ios

📁 Recommended .gitignore

Add this to .gitignore:

node_modules/
dist/
build/
ios/App/App/public/
.DS_Store
.vscode/

