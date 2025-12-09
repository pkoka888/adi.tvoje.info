# Eliška's Christmas 2025 Family Website 🎄

A beautiful, personal website celebrating Eliška's first Christmas (born September 1, 2025) with family memories, photos, and Czech traditions.

## ✨ Features

- **Czech Language**: Complete Czech translations throughout
- **Family Photo Gallery**: Beautiful masonry-style gallery with 20+ Christmas 2025 memories
- **Interactive Timeline**: Story-driven timeline with family milestones
- **Lightbox Gallery**: Full-screen image viewer with keyboard and mouse wheel navigation
- **Responsive Design**: Works perfectly on mobile and desktop
- **Vanilla Tech Stack**: Pure HTML, CSS, and JavaScript - no build step required
- **Production Ready**: Deployed on adi.tvoje.info with nginx and SSL

## 🚀 Quick Start

### Prerequisites
- A web browser (for viewing)
- A web server (for hosting)

### Local Development
```bash
git clone https://github.com/pkoka888/adi.tvoje.info.git
cd adi.tvoje.info

# Option 1: Python simple server
python -m http.server 8000

# Option 2: PHP built-in server
php -S localhost:8000

# Option 3: Node.js http-server (install first: npm install -g http-server)
http-server -p 8000

# Visit http://localhost:8000
```

### Deployment
Simply copy all files to your web server. No build step required!

## 📁 Project Structure

```
├── css/
│   └── styles.css              # All website styles
├── nahledovky_full_quality_images/  # Family photos (not in Git for size)
├── research/                   # Development notes and research
├── tests/                      # Playwright E2E tests
├── index.html                  # Main website file
├── nahledovky_images.json     # Photo metadata
├── package.json                # Playwright test dependencies only
├── playwright.config.js        # Test configuration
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

- **Colors**: Warm burgundy (#722F37), gold (#D4AF37), and cream (#F5F5DC) tones
- **Fonts**: Crimson Text (headlines), Dancing Script (accents), Inter (body)
- **Layout**: CSS Grid masonry layout for photo gallery
- **Theme**: Christmas 2025 family celebration
- **Responsive**: Mobile-first design with breakpoints at 480px, 768px, 1200px

## 📸 Photos

Family photos are stored in `nahledovky_full_quality_images/` directory (excluded from Git for size). The website displays 106 beautiful Christmas photos.

## 🧪 Testing

```bash
# Install test dependencies (first time only)
npm install

# Run Playwright E2E tests
npx playwright test
```

## 📝 Czech Translations

The website includes complete Czech translations:
- "Naše První Vánoce" (Our First Christmas)
- "Představujeme Elišku" (Introducing Eliška)
- "Rolujte pro Vzpomínky" (Scroll for Memories)

## 🎄 About Eliška

Eliška was born on September 1, 2025, and this website celebrates her first Christmas with beautiful family memories and photos.

## 🚀 Future Improvements

### Potential Enhancements
- **Image Optimization**: Compress images further, add WebP format support
- **Lazy Loading**: Load images as user scrolls for faster initial page load
- **Admin Panel**: Add web-based interface to upload photos and edit captions
- **SEO**: Add meta tags, Open Graph tags, and structured data
- **Performance**: Add service worker for offline support
- **Analytics**: Track page visits and popular photos
- **Comments**: Allow family members to leave comments on photos
- **Multi-year Support**: Archive structure for future Christmas galleries

### Admin Panel Options
If you want to add an admin interface:
1. **Backend-as-a-Service**: Firebase, Supabase, or AWS Amplify
2. **Simple PHP Backend**: Upload photos via form, store metadata in JSON
3. **Static Site Generator**: Convert to 11ty or Hugo with content management
4. **Keep it Simple**: Continue editing HTML directly (current approach)

---

**Made with ❤️ for our precious Eliška**
