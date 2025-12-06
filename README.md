# Eliška's Christmas 2025 Family Website 🎄

A beautiful, personal website celebrating Eliška's first Christmas (born September 1, 2025) with family memories, photos, and Czech traditions.

## ✨ Features

- **Czech Language**: Complete Czech translations throughout
- **Family Photo Gallery**: Beautiful gallery of Christmas 2025 memories
- **Countdown Timer**: Live countdown to Christmas 2025
- **Responsive Design**: Works perfectly on mobile and desktop
- **Modern Tech Stack**: React, TypeScript, Tailwind CSS, Framer Motion
- **Production Ready**: Deployed with nginx and SSL

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
git clone https://github.com/pkoka888/adi.tvoje.info.git
cd adi.tvoje.info
npm install
```

### Development
```bash
npm run dev
# Visit http://localhost:3000
```

### Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
├── css/                    # Additional styles
├── dist/                   # Built production files
├── nahledovky_full_quality_images/  # Family photos (not in Git)
├── src/                    # Source code (React components)
├── tests/                  # Playwright tests
├── package.json
├── vite.config.ts         # Build configuration
└── README.md
```

## 🔧 Deployment

The website is deployed on `adi.tvoje.info` with:
- Nginx web server
- SSL certificate (Let's Encrypt)
- Custom nginx config for image serving and cache control

### Pushing to GitHub

To push your changes to GitHub:

```bash
# Configure Git (one time setup)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Or use GitHub CLI if available:
gh auth login

# Then push
git add .
git commit -m "Your commit message"
git push origin main
```

If you get authentication errors, you may need to:
1. Use a Personal Access Token instead of password
2. Set up SSH keys
3. Use GitHub CLI: `gh auth login`

## 🎨 Design

- **Colors**: Warm burgundy, gold, and cream tones
- **Fonts**: Crimson Text, Dancing Script, Inter, Playfair Display
- **Theme**: Christmas 2025 family celebration
- **Responsive**: Mobile-first design

## 📸 Photos

Family photos are stored in `nahledovky_full_quality_images/` directory (excluded from Git for size). The website displays 106 beautiful Christmas photos.

## 🧪 Testing

```bash
# Run tests
npm test

# Run Playwright tests
npx playwright test
```

## 📝 Czech Translations

The website includes complete Czech translations:
- "Naše První Vánoce" (Our First Christmas)
- "Představujeme Elišku" (Introducing Eliška)
- "Rolujte pro Vzpomínky" (Scroll for Memories)

## 🎄 About Eliška

Eliška was born on September 1, 2025, and this website celebrates her first Christmas with beautiful family memories and photos.

---

**Made with ❤️ for our precious Eliška**
