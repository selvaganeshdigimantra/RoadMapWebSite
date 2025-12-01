# 🚀 Usage Guide - Roadmap Web Application

## ✅ Setup Complete!

Your React web application is now fully configured with modern tooling!

---

## 📝 What's Been Set Up

### ✨ Features:

1. **Modern Build System**
   - Vite for fast development and optimized builds
   - React 18.2.0 with latest features
   - Hot Module Replacement (HMR)

2. **Helpful Scripts** (in package.json)
   - `npm run dev` - Start development server
   - `npm run build` - Build for production
   - `npm run preview` - Preview production build
   - `npm run lint` - Run ESLint
   - `npm test` - Run tests
   - `npm run clean` - Clean and reinstall dependencies

3. **Configuration Files**
   - `vite.config.js` - Vite configuration
   - `babel.config.js` - Babel configuration
   - `tsconfig.json` - TypeScript configuration
   - `.eslintrc.js` - ESLint rules

4. **Documentation**
   - `README.md` - Complete project documentation
   - This usage guide

---

## 🎯 How to Run Your App

### Development Mode

```bash
npm run dev
```

This will:
- Start Vite development server
- Open browser at `http://localhost:3000`
- Enable Hot Module Replacement
- Show build errors in browser

### Production Build

```bash
# Build the app
npm run build

# Preview the build
npm run preview
```

---

## 🔧 Daily Development Workflow

### Starting Your Day

1. **Start Development Server**
   ```bash
   npm run dev
   ```

2. **Make Changes**
   - Edit files in `src/` directory
   - Save the file
   - Browser automatically updates ✨

### Common Tasks

```bash
# Run linter
npm run lint

# Run tests
npm test

# Clean and reinstall
npm run clean
```

---

## 🐛 Troubleshooting

### App Won't Start?

```bash
# 1. Clean everything
npm run clean

# 2. Try again
npm run dev
```

### Port Already in Use?

Change port in `vite.config.js`:
```javascript
server: {
  port: 3001, // Change this
  open: true,
}
```

Or use command line:
```bash
npm run dev -- --port 3001
```

### Build Errors?

```bash
# Clear Vite cache
rm -rf node_modules/.vite

# Reinstall
npm install

# Try again
npm run dev
```

### Module Not Found?

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

---

## 🔐 Environment Configuration

Create a `.env` file in the root directory:

```env
# Firebase Configuration (prefix with VITE_)
VITE_FIREBASE_API_KEY=your_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id

# API Configuration
VITE_API_BASE_URL=https://your-api.com
```

**Important**: In Vite, environment variables must be prefixed with `VITE_` to be accessible in client code.

Access in code:
```javascript
const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
```

---

## 🎨 Development Tips

### Hot Module Replacement

- Changes reflect instantly in browser
- No page refresh needed
- State is preserved during updates

### Debugging

1. **Browser DevTools**
   - Press F12 to open
   - Check Console for errors
   - Use React DevTools extension

2. **React DevTools**
   - Install browser extension
   - Inspect component tree
   - Debug state and props

3. **Vite DevTools**
   - Built-in error overlay
   - Shows build errors in browser

---

## 📂 Project Structure

```
RoadMapWebFrontend/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── screens/            # Screen components
│   ├── components/         # Reusable components
│   ├── Redux/              # State management
│   ├── utils/              # Helper functions
│   ├── Icons/              # Icon components
│   ├── App.js              # Root component
│   ├── App.css             # App styles
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── assets/                 # Images, fonts, icons
├── Constant/               # Constants
├── apis/                   # API clients
├── vite.config.js          # Vite config
└── package.json            # Dependencies
```

---

## 🚢 Building for Production

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

Output will be in `dist/` directory.

### Preview Production Build
```bash
npm run preview
```

---

## 📚 Additional Resources

- [React Docs](https://react.dev/)
- [Vite Docs](https://vitejs.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Firebase Docs](https://firebase.google.com/docs)

---

## ✨ Tips for Success

1. **Keep dev server running** - Faster development
2. **Use browser DevTools** - Great for debugging
3. **Check console** - Errors appear there first
4. **Use React DevTools** - Inspect component state
5. **Lint regularly** - Catch errors early

---

## 🎉 You're All Set!

Your app is ready for development. Just run:

```bash
npm run dev
```

And start coding! 🚀

---

**Need Help?**
- Check `README.md` for detailed documentation
- Review Vite documentation: https://vitejs.dev/
- Check browser console for errors

**Happy Coding!** ✨
