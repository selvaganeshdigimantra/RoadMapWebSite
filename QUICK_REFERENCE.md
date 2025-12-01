# 📌 Quick Reference Card - React Web App

## 🚀 Start Development

### Fastest Way
```bash
npm run dev
```
Opens at `http://localhost:3000`

### Build for Production
```bash
npm run build
npm run preview
```

---
## 📝 Common Commands

| Task | Command |
|------|---------|
| **Start Dev Server** | `npm run dev` |
| **Build Production** | `npm run build` |
| **Preview Build** | `npm run preview` |
| **Run Tests** | `npm test` |
| **Lint Code** | `npm run lint` |
| **Clean Install** | `npm run clean` |

---
## 🔧 Fix Common Issues

### Build Failed
```bash
npm run clean
npm install
npm run dev
```

### Port 3000 Busy
Change port in `vite.config.js` or use:
```bash
npm run dev -- --port 3001
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

---
## 📁 Important Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies & scripts |
| `vite.config.js` | Vite configuration |
| `src/main.jsx` | Application entry point |
| `src/App.js` | Root component |
| `public/index.html` | HTML template |

---
## 🎯 Key Locations

```
src/screens/      → Your screen components
src/components/   → Reusable UI components
src/Redux/        → State management
public/           → Static assets
assets/           → Images, fonts, icons
```

---
## 🐛 Emergency Commands

```bash
# Nuclear option - clean everything
rm -rf node_modules dist
npm install
npm run dev
```

---
## ⚡ Pro Tips

1. Vite provides instant HMR (Hot Module Replacement)
2. Changes reflect immediately in browser
3. Use browser DevTools for debugging
4. Check console for errors

---
## 📞 Getting Help

1. Check `README.md` for full documentation
2. Review Vite docs: https://vitejs.dev/
3. Check browser console for errors

---

**Print this and keep it handy!** 📄
