Here’s an expanded guide that incorporates the React Native-specific instructions, along with the detailed steps for cloning, installing dependencies, running the project, handling common errors, and performing basic Git operations for the "RoadmapFrontendRevised" repository:

---

## Comprehensive Guide for "RoadmapFrontendRevised" Repository

### Cloning the Repository

#### 1. Open Terminal (Command Prompt on Windows)

- Open your terminal or command prompt application.

#### 2. Clone Repository

- Choose one of the following methods based on your preference:

  Using HTTPS:

  - Run the following command to clone with HTTPS:
    ```bash
    git clone https://github.com/Tushar9967/RoadmapFrontendRevised.git
    ```

  **Using SSH:**

  - Ensure you have set up SSH keys in your GitHub account and configured SSH in your local Git environment.
  - Run the following command to clone with SSH:
    ```bash
    git clone git@github.com:Tushar9967/RoadmapFrontendRevised.git
    ```

#### 3. **Navigate to Cloned Directory**

- Change directory into the cloned repository:
  ```bash
  cd RoadmapFrontendRevised
  ```

### Environment Setup for React Native (if applicable)

#### 4. **Install Node.js and npm**

- Ensure Node.js and npm (Node Package Manager) are installed on your machine. You can download them from [nodejs.org](https://nodejs.org/).

### Running the React Native Project

#### 6. Start Metro Server\*\*

- Start Metro, the JavaScript bundler that ships with React Native:
  ```bash
  npm start
  ```
  - Metro will start running in its own terminal window.

#### 7. **Start the Application**

- Open a new terminal from the root of your React Native project. Depending on your platform, run the following commands:

  **For Android:**

  ```bash
  npm run android
  ```

  or

  ```bash
  npx react-native run-android
  ```

  **For iOS:**

  1. Move to ios folder of Project

  ```bash
   cd {path-to-project}/RoadmapFrontendRevised/ios
  ```

  2.  Run below command

  ```bash
  pod install
  ```

  if you get checksum error follow 2nd answer in https://stackoverflow.com/questions/77738691/error-installing-boost-verification-checksum-was-incorrect-expected
  In second answer update node_modlules/react-native/third-party-podspecs/boost.podspec to this URL
  spec.source = { :http => 'https://archives.boost.io/release/1.83.0/source/boost_1_83_0.tar.bz2',
  :sha256 => '6478edfe2f3305127cffe8caf73ea0176c53769f4bf1585be237eb30798c3b8e' }

  For "Called object type 'facebook::flipper::SocketCertificateProvider' is not a function or function pointer"
  Follow: https://stackoverflow.com/questions/78121217/build-error-on-xcode-15-3-called-object-type-facebookflippersocketcertifi

  3. Open roadmap.xcworkspace in Xcode

  4. Connect device, select device/simulator in dropdown and click run button from top bar in xcode

  If build fails with error "Command PhaseScriptExecution failed with a nonzero exit code", follow https://stackoverflow.com/questions/53289524/xcode-10-2-1-command-phasescriptexecution-failed-with-a-nonzero-exit-code

  If you get error in device "No bundle URL present Make sure you’re running a packager server or have included a .jsbundle file", follow https://stackoverflow.com/questions/77245530/from-xcode-only-no-bundle-url-present-make-sure-you-re-running-a-packager-ser (You will have to run npx react-native bundle --entry-file index.js --platform ios --dev false --bundle-output ios/main.jsbundle --assets-dest ios to reflect any changes made by you) (TODO: need to find solution so that we don't have to run this again and again)

### Modifying and Developing the App

#### 8. **Modifying Your App**

- After successfully starting your app, you can modify it:

  1.  Open `App.tsx` (or the relevant entry point) in your text editor.
  2.  Make your desired changes.

#### 9. **Hot Reloading**

- For **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Developer Menu** (<kbd>Ctrl</kbd> + <kbd>M</kbd> on Windows/Linux, <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> on macOS).

- For **iOS**: Hit <kbd>Cmd ⌘</kbd> + <kbd>R</kbd> in your iOS Simulator.

### Basic Git Operations

#### 10. **Commit and Push Changes**

- Stage all changes:

  ```bash
  git add .
  ```

- Commit changes with a descriptive message:

  ```bash
  git commit -m "Your commit message here"
  ```

- Push committed changes to the remote repository:
  ```bash
  git push
  ```

### Code Formatting with Prettier

#### 11. **Using Prettier**

- Format on save:
  1. Install the Prettier extension in your code editor (VS Code recommended)
     - name of extension : **_Prettier - Code formatter_**
  2. Enable "Format on Save" in VS Code:
     - Open VS Code Settings (⌘ + , on Mac, Ctrl + , on Windows)
     - Search for "Format On Save"
     - Check the box for "Editor: Format On Save"
     - Search for "Default Formatter"
     - Select "Prettier - Code formatter" from the dropdown
  3. Prettier will automatically format your code when you save a file

### Troubleshooting and Additional Resources

#### 12.Troubleshooting

- If you encounter issues, refer to the React Native [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

#### 13. Learn More

- Explore more about React Native:
  - [React Native Website](https://reactnative.dev)
  - [Getting Started](https://reactnative.dev/docs/environment-setup)
  - [React Native Basics](https://reactnative.dev/docs/getting-started)
  - [React Native Blog](https://reactnative.dev/blog)
  - [React Native GitHub Repository](https://github.com/facebook/react-native)
