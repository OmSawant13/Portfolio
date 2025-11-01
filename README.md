# Om Sawant - Portfolio Website

A modern, high-tech portfolio website showcasing my projects, experience, and skills. Built with vanilla HTML, CSS, and JavaScript, featuring stunning animations, particle effects, and a sleek glassmorphism design.

## 🌟 Features

- **Modern Design**: Inspired by bundlwise.com and alsoarpit.com with glassmorphism effects
- **Particle Animation**: Interactive particle background with connection lines
- **Smooth Scrolling**: Seamless navigation between sections
- **Typing Animation**: Dynamic text typing effect in hero section
- **Responsive Design**: Fully responsive across all devices
- **Scroll Animations**: Elements animate as you scroll
- **Dark Theme**: Modern dark color scheme with gradient accents

## 🚀 Getting Started

### Prerequisites

No build tools or dependencies required! This is a pure HTML/CSS/JavaScript website.

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! The website is ready to view.

### Local Development

For the best experience during development, you can use a local server:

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
├── index.html      # Main HTML file
├── styles.css      # All styling and animations
├── script.js       # JavaScript for interactivity
└── README.md       # This file
```

## 🎨 Customization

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
    <div class="project-image">
        <div class="project-overlay">
            <a href="#" class="project-button">View Project</a>
        </div>
    </div>
    <div class="project-content">
        <div class="project-tags">
            <span class="tag">Technology</span>
        </div>
        <h3 class="project-title">Project Name</h3>
        <p class="project-description">Project description...</p>
    </div>
</div>
```

### Modifying Content

- **Personal Info**: Edit the hero section in `index.html`
- **About Section**: Update the about text
- **Experience**: Modify timeline items
- **Skills**: Add or remove skills in the skills section
- **Contact**: Update contact information

## 🚀 Deployment

### Netlify (Recommended)

1. Sign up/login to [Netlify](https://www.netlify.com/)
2. Drag and drop your project folder to Netlify
3. Your site will be live instantly!

### Vercel

1. Sign up/login to [Vercel](https://vercel.com/)
2. Import your repository
3. Deploy with one click

### GitHub Pages

1. Create a repository on GitHub
2. Push your code to the repository
3. Go to Settings > Pages
4. Select your branch and folder
5. Your site will be available at `https://yourusername.github.io/Portfolio`

## 🛠️ Technologies Used

- HTML5
- CSS3 (with CSS Grid, Flexbox, Animations)
- Vanilla JavaScript (ES6+)
- Canvas API (for particle animations)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This project is open source and available for personal use.

## 📧 Contact

- **Email**: omoffice1305@gmail.com
- **Phone**: +91 9137883718
- **LinkedIn**: [Om Sawant](https://www.linkedin.com/in/om-sawant-48155a32a/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app)
- **GitHub**: [OmSawant13](https://github.com/OmSawant13)

## 🙏 Acknowledgments

- Design inspiration from [Bundlwise](http://bundlwise.com/) and [alsoarpit.com](https://alsoarpit.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)
- Icons and SVG graphics

---

Built with ❤️ by Om Sawant

