# ShortLink - Modern URL Shortener

A beautiful, modern URL shortener built with HTML, Tailwind CSS, and Alpine.js. Features a stunning design with dark mode, animations, and a fully functional demo.

![ShortLink Preview](https://img.shields.io/badge/Preview-Live-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?logo=tailwind-css&logoColor=white)
![Alpine.js](https://img.shields.io/badge/Alpine.js-8BC0D0?logo=alpine.js&logoColor=white)

## ✨ Features

- 🎨 **Modern Design** - Beautiful gradients, glass morphism, smooth animations
- 🌙 **Dark Mode** - System preference detection with manual toggle
- ⚡ **Lightning Fast** - No build step, loads instantly via CDN
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- ♿ **Accessible** - Semantic HTML, ARIA labels, keyboard navigation
- 🔗 **Functional Demo** - Actually shortens URLs with localStorage persistence
- 📋 **Copy & Share** - One-click copy, native Web Share API support
- 🎯 **Keyboard Shortcuts** - `Cmd/Ctrl + K` to focus, `Escape` to clear
- 💾 **Offline Ready** - Service Worker for offline support
- 🎭 **Reduced Motion** - Respects `prefers-reduced-motion`

## 🚀 Quick Start

### Option 1: Open Directly
Simply open `index.html` in any modern browser - no server required!

### Option 2: Local Server (Recommended)
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## 🛠 Tech Stack

- **HTML5** - Semantic, accessible markup
- **Tailwind CSS** (CDN) - Utility-first styling with custom config
- **Alpine.js** (CDN) - Lightweight reactive framework
- **Lucide Icons** (CDN) - Beautiful, consistent icons
- **Inter Font** (Google Fonts) - Modern typography

## 📁 Project Structure

```
url-shortener/
├── index.html      # Main application (HTML + Tailwind config + styles)
├── script.js       # Application logic (Alpine.js + utilities)
├── sw.js           # Service Worker for offline support
├── README.md       # This file
└── LICENSE         # MIT License
```

## 🎨 Design Highlights

- **Gradient Text** - Primary brand colors throughout
- **Glass Morphism** - Frosted glass cards with backdrop blur
- **Animated Background** - Floating particles + gradient orbs
- **Micro-interactions** - Hover states, focus rings, loading spinners
- **Toast Notifications** - Non-intrusive feedback system
- **Smooth Transitions** - Page load animations, state changes

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl + K` | Focus URL input |
| `Escape` | Clear all inputs/results |
| `Enter` | Submit form (when focused) |

## 🔧 Customization

### Colors
Edit the `tailwind.config` in `index.html` to customize the color palette:

```javascript
colors: {
    primary: { /* your primary colors */ },
    accent: { /* your accent colors */ }
}
```

### Animations
Custom animations are defined in the Tailwind config:
- `fade-in`, `slide-up`, `slide-down`
- `scale-in`, `pulse-soft`, `float`, `shimmer`

## 🌐 Deployment

### GitHub Pages
1. Push to a GitHub repository
2. Go to Settings → Pages
3. Select "Deploy from branch" → `main` → `/ (root)`
4. Your site will be live at `https://username.github.io/repo-name`

### Netlify / Vercel / Cloudflare Pages
Simply connect your repository - zero config needed!

### Any Static Host
Upload the files to any static hosting service (AWS S3, Firebase Hosting, Surge.sh, etc.)

## 📱 PWA Support

The app includes a Service Worker (`sw.js`) for:
- Offline caching
- Fast subsequent loads
- Install prompts on mobile

To enable PWA features, add a `manifest.json` and update `sw.js` with your domain.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) for the amazing utility framework
- [Alpine.js](https://alpinejs.dev/) for lightweight reactivity
- [Lucide](https://lucide.dev/) for beautiful icons
- [Inter Font](https://fonts.google.com/specimen/Inter) for typography

---

Built with ❤️ by the ShortLink team