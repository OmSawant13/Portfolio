# Om Sawant - Portfolio Website

A modern, high-tech portfolio website showcasing projects, experience, and skills. Built with vanilla HTML, CSS, and JavaScript, featuring stunning animations, particle effects, and a sleek glassmorphism design.

🌐 **Live Website**: [https://omsawant-54e55.web.app](https://omsawant-54e55.web.app)

## 🌟 Features

- **Modern Design**: Clean glassmorphism design with transparent blur effects
- **Particle Animation**: Interactive particle background with connection lines
- **Smooth Scrolling**: Seamless navigation between sections
- **Typing Animation**: Dynamic text typing effects in hero section
- **Responsive Design**: Fully responsive across all devices (mobile, tablet, desktop)
- **Scroll Animations**: Elements animate as you scroll through the page
- **Dark Theme**: Modern dark color scheme with cyan/blue gradient accents
- **Transparent Header**: Blurred glassmorphism navigation bar
- **Project Showcase**: Beautiful project cards with status indicators and tags
- **Interactive Elements**: Hover effects, animations, and smooth transitions

## 🚀 Getting Started

### Prerequisites

No build tools or dependencies required! This is a pure HTML/CSS/JavaScript website.

### Local Development

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! The website is ready to view.

**For better development experience, use a local server:**

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js (if you have it installed):**
```bash
npx http-server
```

Then open `http://localhost:8000` in your browser.

## 📁 Project Structure

```
Portfolio/
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── script.js           # JavaScript for interactivity
├── firebase.json       # Firebase hosting configuration
├── .firebaserc         # Firebase project configuration
├── .gitignore          # Git ignore rules
├── README.md           # This file
└── FIREBASE_DEPLOY.md  # Deployment guide
```

## 🎨 Design Highlights

### Color Scheme
- **Primary**: Cyan (#06b6d4)
- **Secondary**: Blue (#3b82f6)
- **Accent**: Amber (#f59e0b)
- **Background**: Dark Slate (#0f172a)
- **Text**: Light gray tones for readability

### Key Sections
1. **Hero Section**: Typing animations, tagline, and personal info card
2. **About**: Professional summary with statistics
3. **Experience**: Timeline of work and leadership roles
4. **Projects**: Grid layout showcasing 10 projects with tags and status
5. **Skills**: Categorized skills with icons
6. **Education**: Academic background
7. **Contact**: Social links and contact information

## 🚀 Deployment

### Firebase Hosting (Current)

The website is deployed on Firebase Hosting:

**Live URLs:**
- Primary: https://omsawant-54e55.web.app
- Alternative: https://omsawant-54e55.firebaseapp.com

**To deploy updates:**
```bash
firebase deploy --only hosting
```

**First-time setup:**
```bash
# Install Firebase CLI (if not installed)
npm install -g firebase-tools

# Login to Firebase
firebase login

# Deploy
firebase deploy --only hosting
```

### Alternative Deployment Options

#### Netlify
1. Sign up/login to [Netlify](https://www.netlify.com/)
2. Drag and drop your project folder
3. Your site will be live instantly!

#### Vercel
1. Sign up/login to [Vercel](https://vercel.com/)
2. Import your repository
3. Deploy with one click

#### GitHub Pages
1. Create a repository on GitHub
2. Push your code
3. Go to Settings > Pages
4. Select your branch and folder
5. Your site will be available at `https://yourusername.github.io/Portfolio`

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Advanced styling with Grid, Flexbox, Animations, Glassmorphism
- **Vanilla JavaScript (ES6+)**: No frameworks, pure JavaScript
- **Canvas API**: For particle animations
- **Firebase Hosting**: Website deployment

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## ✨ Key Features Explained

### Particle Background
Interactive particle system with dynamic connections creating a network effect in the background.

### Typing Animations
- Hero section: Rotating text showing different roles
- Info card: Sequential typing of personal information

### Transparent Header
Glassmorphism effect with blur background that becomes more opaque on scroll.

### Project Cards
- Status indicators (Complete, Top 10, Selected, Idea Phase)
- Date tracking
- Technology tags
- Action buttons
- Hover animations

### Skills Grid
Categorized skills with icons, hover effects, and level indicators.

## 🎯 Customization

### Changing Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #06b6d4;      /* Cyan */
    --secondary-color: #3b82f6;    /* Blue */
    --accent-color: #f59e0b;       /* Amber */
    --bg-dark: #0f172a;            /* Dark slate */
    /* ... */
}
```

### Adding Projects

Add new project cards in the `#projects` section of `index.html`:

```html
<div class="project-card">
    <div class="project-content">
        <div class="project-actions">
            <a href="#" class="project-button">View Project</a>
        </div>
        <div class="project-meta">
            <span class="project-date">Date</span>
            <span class="project-status complete">Status</span>
        </div>
        <h3 class="project-title">Project Name</h3>
        <p class="project-description">Description...</p>
        <div class="project-tags">
            <span class="tag">Technology</span>
        </div>
    </div>
</div>
```

### Modifying Content

- **Personal Info**: Edit the hero section in `index.html`
- **About Section**: Update the about text
- **Experience**: Modify timeline items in the experience section
- **Skills**: Add or remove skills in the skills section
- **Contact**: Update contact information and social links

### Updating Tagline

The tagline "Tried but too ambitious to stop" can be changed in `index.html`:

```html
<div class="hero-tagline">
    <span class="tagline-quote">"</span>
    <span class="tagline-text">Your custom tagline here</span>
    <span class="tagline-quote">"</span>
</div>
```

## 📧 Contact

- **Email**: omoffice1305@gmail.com
- **Phone**: +91 9137883718
- **LinkedIn**: [Om Sawant](https://www.linkedin.com/in/om-sawant-48155a32a/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app)
- **GitHub**: [OmSawant13](https://github.com/OmSawant13)

## 📝 License

This project is open source and available for personal use.

## 🙏 Acknowledgments

- Design inspiration from [Bundlwise](http://bundlwise.com/) and [alsoarpit.com](https://alsoarpit.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)
- Icons and SVG graphics
- Firebase for hosting infrastructure

## 🎓 About

Built by **Om Sawant** - A B.Tech CSE student passionate about building innovative solutions and bringing ideas to life through code.

**Tagline**: "Tried but too ambitious to stop"

---

Built with ❤️ using modern web technologies

**Last Updated**: 2025
