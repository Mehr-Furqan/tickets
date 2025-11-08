# React Native Mobile Application

A React Native cross-platform mobile application built with modern mobile development practices.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the App](#running-the-app)
- [Project Structure](#project-structure)
- [Dependencies](#dependencies)
- [Building for Production](#building-for-production)
- [Troubleshooting](#troubleshooting)

## 🔧 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **Yarn** or **npm** package manager
- **React Native CLI**
- **Xcode** (for iOS development) - macOS only
- **Android Studio** (for Android development)
- **Java Development Kit (JDK)** 11 or higher
- **CocoaPods** (for iOS dependencies) - `sudo gem install cocoapods`

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. **Install dependencies**
   ```bash
   yarn install
   # or
   npm install
   ```

3. **Install iOS dependencies** (macOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

   **Note:** If you encounter CocoaPods errors related to React Core, run:
   ```bash
   grep -rl "s.dependency 'React/Core'" node_modules/ | xargs sed -i '' 's=React/Core=React-Core=g'
   ```

## ⚙️ Configuration

Before running the app, you need to configure the following:

### 1. API Configuration

Edit `api/Env.js` and replace the placeholders:

```javascript
const baseUrl = "YOUR_DEV_API_URL_HERE";
export const appUrl = "YOUR_DEV_APP_URL_HERE";
```

### 2. Stripe Configuration

Edit `App.js` and add your Stripe publishable key:

```javascript
const stripeTestingKey = "YOUR_STRIPE_PUBLISHABLE_KEY_HERE";
```

### 3. Firebase Configuration

#### iOS
Edit `ios/StampBox/GoogleService-Info.plist` and replace all placeholders:
- `YOUR_CLIENT_ID_HERE`
- `YOUR_API_KEY_HERE`
- `YOUR_PROJECT_ID_HERE`
- `YOUR_STORAGE_BUCKET_HERE`
- `YOUR_DATABASE_URL_HERE`
- etc.

#### Android
Add `google-services.json` to `android/app/` directory with your Firebase configuration.

### 4. Facebook Configuration

Edit `ios/StampBox/Info.plist` and replace:
- `YOUR_FACEBOOK_APP_ID_HERE`
- `YOUR_FACEBOOK_CLIENT_TOKEN_HERE`

### 5. App Identifiers

#### Android
Edit `android/app/build.gradle`:
```gradle
applicationId "com.yourcompany.yourapp"
```

Edit `android/app/src/main/AndroidManifest.xml`:
```xml
package="com.yourcompany.yourapp"
```

#### iOS
The bundle identifier is configured in Xcode project settings. Update:
- Product Bundle Identifier: `com.yourcompany.yourapp`
- Product Name: `YourAppName`

### 6. App Names

- **Android**: Edit `android/app/src/main/res/values/strings.xml`
- **iOS**: Edit `ios/StampBox/Info.plist` (CFBundleDisplayName)

## 🚀 Running the App

### Start Metro Bundler

```bash
npx react-native start
# or
yarn start
```

### Run on Android

```bash
npx react-native run-android
# or
yarn android
```

**Prerequisites:**
- Android Studio installed
- Android SDK configured
- Android emulator running or device connected via USB with USB debugging enabled

### Run on iOS

```bash
npx react-native run-ios
# or
yarn ios
```

**Prerequisites:**
- macOS with Xcode installed
- iOS Simulator or physical device
- CocoaPods dependencies installed

## 📁 Project Structure

```
├── android/                 # Android native code
├── ios/                     # iOS native code
├── src/                     # Source code
│   ├── Auth/               # Authentication screens
│   ├── Home/                # Home screen components
│   ├── Navigation/         # Navigation configuration
│   ├── Store/              # Store/Shop related screens
│   ├── Profile/            # User profile screens
│   └── ...
├── api/                     # API configuration
│   ├── Env.js              # Environment variables
│   ├── MindAxios.js        # HTTP client configuration
│   └── Routes.js           # API routes
├── components/             # Reusable components
├── redux/                   # Redux store configuration
├── assets/                  # Images, fonts, and other assets
├── App.js                   # Main app component
└── package.json            # Dependencies and scripts
```

## 📚 Dependencies

### Core Dependencies

- **React Native** 0.68.2
- **React Navigation** - Navigation library
- **Redux** - State management
- **Axios** - HTTP client
- **React Native Firebase** - Firebase integration
- **Stripe React Native** - Payment processing
- **React Native Vector Icons** - Icon library

### Key Features

- 🔐 Authentication (Email, Google, Facebook)
- 💳 Payment processing (Stripe)
- 📱 Push notifications
- 🖼️ Image handling and editing
- 💬 Chat functionality
- 📊 Analytics integration
- 🌐 Multi-language support

## 🏗️ Building for Production

### Android

1. Generate a signed APK:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

2. Generate a signed AAB (for Play Store):
   ```bash
   ./gradlew bundleRelease
   ```

### iOS

1. Open the project in Xcode:
   ```bash
   open ios/YourAppName.xcworkspace
   ```

2. Select your target device/simulator
3. Go to **Product → Archive**
4. Use the Organizer to upload to App Store or export IPA

## 🐛 Troubleshooting

### Metro Bundler Issues

Clear cache and restart:
```bash
npx react-native start --reset-cache
```

### iOS Build Issues

1. Clean build folder in Xcode: **Product → Clean Build Folder**
2. Reinstall pods:
   ```bash
   cd ios
   rm -rf Pods Podfile.lock
   pod install
   cd ..
   ```

### Android Build Issues

1. Clean Gradle cache:
   ```bash
   cd android
   ./gradlew clean
   cd ..
   ```

2. Clear React Native cache:
   ```bash
   watchman watch-del-all
   rm -rf node_modules
   yarn install
   ```

### Common Issues

- **"Unable to resolve module"**: Delete `node_modules` and reinstall
- **"Command failed"**: Ensure all prerequisites are installed
- **iOS Simulator not launching**: Check Xcode installation and simulator availability
- **Android build fails**: Verify Android SDK and environment variables are set correctly

## 📝 Environment Variables

Create a `.env` file in the root directory for environment-specific variables (if using react-native-config):

```
API_URL=your_api_url_here
STRIPE_KEY=your_stripe_key_here
```

**Note:** Ensure `.env` files are in `.gitignore` to prevent committing sensitive data.

## 🔒 Security Notes

- Never commit API keys, secrets, or credentials to version control
- Use environment variables for sensitive configuration
- Keep `google-services.json` and `GoogleService-Info.plist` out of public repositories
- Rotate keys if they are accidentally exposed

## 📄 License

[Your License Here]

## 🤝 Contributing

[Your contribution guidelines here]

## 📞 Support

[Your support contact information here]

---

**Note:** This is a template project. Replace all placeholder values with your actual configuration before building and deploying.
