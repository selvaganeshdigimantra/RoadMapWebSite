# Roadmap Web Application - React JS

A modern React web application for managing and visualizing roadmaps with Firebase authentication and Google Sign-In support.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 18.x ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager

## 🚀 Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:3000`

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build**
   ```bash
   npm run preview
   ```

## 📱 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests |

## 🏗️ Project Structure

```
RoadMapWebFrontend/
├── public/              # Static assets
│   └── index.html       # HTML entry point
├── src/
│   ├── components/      # Reusable components
│   ├── screens/         # Screen components
│   ├── Redux/           # Redux store and actions
│   ├── utils/           # Utility functions
│   ├── Icons/           # Icon components
│   ├── App.js           # Root component
│   ├── App.css          # App styles
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles
├── assets/              # Images, fonts, icons
├── Constant/            # Constants and endpoints
├── apis/                # API client configuration
├── vite.config.js       # Vite configuration
├── babel.config.js      # Babel configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id

# API Configuration
VITE_API_BASE_URL=your_api_url
```

**Note:** In Vite, environment variables must be prefixed with `VITE_` to be accessible in the client code.

## 📦 Dependencies

### Main Dependencies
- React 18.2.0
- React DOM 18.2.0
- React Navigation 6.x (with web support)
- Redux Toolkit
- React Query (TanStack)
- Firebase 10.x
- Vite 5.x (Build tool)
- React Native Web (for component compatibility)

### Key Features
- ✅ Firebase Authentication
- ✅ Google Sign-In
- ✅ React Navigation (Web compatible)
- ✅ SVG Support
- ✅ Redux State Management
- ✅ React Query for data fetching
- ✅ Modern Vite build system

## 🔄 Migration from React Native

This project has been converted from React Native to React Web. The following changes have been made:

### Completed
- ✅ Removed React Native specific folders (android, ios)
- ✅ Updated package.json for web dependencies
- ✅ Created Vite configuration
- ✅ Updated entry points (main.jsx, index.html)
- ✅ Updated App.js for web compatibility
- ✅ Updated configuration files (babel, typescript, eslint)

### Components Using React Native Web
The application uses `react-native-web` to maintain compatibility with existing React Native components. This allows the codebase to work on web without major refactoring.

**Components that need attention:**
- All components using `StyleSheet`, `View`, `Text`, `TouchableOpacity` from `react-native` are now using `react-native-web`
- Responsive screen utilities (`react-native-responsive-screen`) may need web-specific alternatives
- Some gesture handlers and animations may need web-specific implementations

### Future Improvements
For a fully native web experience, consider:
1. Replacing `react-native-web` components with standard HTML/CSS
2. Using CSS modules or styled-components instead of StyleSheet
3. Implementing web-specific responsive design (CSS Grid, Flexbox)
4. Replacing React Navigation with React Router for better web routing
5. Using web-optimized animation libraries

## 🛠️ Troubleshooting

### Build Fails
1. **Clear node_modules and reinstall**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Clear Vite cache**
   ```bash
   rm -rf node_modules/.vite
   ```

### Port Already in Use
```bash
# Change port in vite.config.js or use:
npm run dev -- --port 3001
```

### Module Not Found Errors
- Ensure all dependencies are installed: `npm install`
- Check that imports use correct paths
- Verify Vite alias configuration in `vite.config.js`

## 🔐 Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Add a Web app to your Firebase project
3. Copy the Firebase configuration
4. Add it to your `.env` file with `VITE_` prefix
5. Enable Authentication methods (Email/Password, Google)

## 📝 Development Notes

### Using React Native Web
Components are currently using `react-native-web` for compatibility. To use them:

```javascript
import { View, Text, StyleSheet } from 'react-native';
```

These will render as standard HTML elements in the browser.

### Styling
- Use `StyleSheet.create()` for component styles (via react-native-web)
- Global styles can be added to `src/index.css`
- Component-specific styles in `src/App.css`

### Routing
The app uses React Navigation which supports web. For web-specific routing features, consider migrating to React Router in the future.

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm test -- --watch
```

## 📄 License

This project is private and proprietary.

## 👥 Support

For issues and questions:
- Check the [Troubleshooting](#-troubleshooting) section
- Review React documentation: https://react.dev/
- Review Vite documentation: https://vitejs.dev/

---

**Built with ❤️ using React and Vite**
