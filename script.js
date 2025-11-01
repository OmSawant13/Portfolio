// Particle Canvas Animation
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Particle System
class Particle {
    constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width || this.x < 0) {
            this.speedX = -this.speedX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.speedY = -this.speedY;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${this.opacity})`;
        ctx.fill();
    }
}

// Create particles
const particles = [];
const particleCount = 100;

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

// Animation loop
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Connect nearby particles
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(6, 182, 212, ${0.15 * (1 - distance / 150)})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    }

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();

// Typing Effect
const typingTexts = [
    'B.Tech CSE Student',
    'Front-End Developer',
    'Tech Lead',
    'Hackathon Leader',
    'Business & Tech Enthusiast'
];

let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let typingDelay = 100;

function typeText() {
    const typingElement = document.getElementById('typingText');
    const currentText = typingTexts[currentTextIndex];

    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, currentCharIndex - 1);
        currentCharIndex--;
        typingDelay = 50;
    } else {
        typingElement.textContent = currentText.substring(0, currentCharIndex + 1);
        currentCharIndex++;
        typingDelay = 100;
    }

    if (!isDeleting && currentCharIndex === currentText.length) {
        typingDelay = 2000;
        isDeleting = true;
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentTextIndex = (currentTextIndex + 1) % typingTexts.length;
        typingDelay = 500;
    }

    setTimeout(typeText, typingDelay);
}

// Start typing effect after a delay
setTimeout(typeText, 1000);

// Floating Card Typing Effect - Paragraph Format
const cardParagraphText = "Hi, I'm Om Sawant, an 18-year-old B.Tech CSE student from Kalyan, India. I'm passionate about building innovative solutions and bringing ideas to life through code. Currently leading tech projects and participating in hackathons, I'm always eager to learn, grow, and make an impact in the world of technology.";

// Define highlight segments
const highlights = [
    { text: 'Om Sawant', class: 'highlight-name', start: 8 },
    { text: '18-year-old', class: 'highlight', start: 22 },
    { text: 'Kalyan, India', class: 'highlight', start: 58 },
];

function typeCardParagraph() {
    const paragraphElement = document.getElementById('cardParagraph');
    if (!paragraphElement) return;

    const cursor = paragraphElement.querySelector('.cursor-blink');
    if (cursor) {
        cursor.style.opacity = '1';
    }

    let index = 0;

    const typingInterval = setInterval(() => {
        if (index <= cardParagraphText.length) {
            const currentText = cardParagraphText.substring(0, index);

            // Build HTML with highlights
            let finalHtml = '';
            let currentPos = 0;

            // Sort highlights by start position
            const sortedHighlights = [...highlights].sort((a, b) => a.start - b.start);

            sortedHighlights.forEach(highlight => {
                const startPos = highlight.start;
                const endPos = startPos + highlight.text.length;

                // Add text before this highlight
                if (startPos > currentPos && startPos <= index) {
                    finalHtml += escapeHtml(currentText.substring(currentPos, Math.min(startPos, index)));
                }

                // Add highlight if we've reached it
                if (index > startPos) {
                    const highlightStart = Math.max(startPos, currentPos);
                    const highlightEnd = Math.min(endPos, index);
                    if (highlightEnd > highlightStart) {
                        finalHtml += `<span class="${highlight.class}">${escapeHtml(currentText.substring(highlightStart, highlightEnd))}</span>`;
                    }
                    currentPos = highlightEnd;
                }
            });

            // Add remaining text
            if (currentPos < index) {
                finalHtml += escapeHtml(currentText.substring(currentPos));
            }

            paragraphElement.innerHTML = finalHtml + '<span class="cursor-blink">|</span>';
            index++;
        } else {
            clearInterval(typingInterval);
            // Final render with all highlights
            let finalHtml = '';
            let currentPos = 0;

            const sortedHighlights = [...highlights].sort((a, b) => a.start - b.start);

            sortedHighlights.forEach(highlight => {
                const startPos = highlight.start;
                const endPos = startPos + highlight.text.length;

                // Add text before highlight
                if (startPos > currentPos) {
                    finalHtml += escapeHtml(cardParagraphText.substring(currentPos, startPos));
                }

                // Add highlighted text
                finalHtml += `<span class="${highlight.class}">${escapeHtml(cardParagraphText.substring(startPos, endPos))}</span>`;
                currentPos = endPos;
            });

            // Add remaining text
            if (currentPos < cardParagraphText.length) {
                finalHtml += escapeHtml(cardParagraphText.substring(currentPos));
            }

            paragraphElement.innerHTML = finalHtml;

            // Hide cursor after typing completes
            if (cursor) {
                setTimeout(() => {
                    cursor.style.opacity = '0';
                }, 1000);
            }
        }
    }, 40); // Typing speed
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Start card typing effect after hero typing starts
setTimeout(typeCardParagraph, 2000);

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Animate stats on scroll
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statCards = entry.target.querySelectorAll('.stat-card');
            statCards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-grid');
if (statsSection) {
    document.querySelectorAll('.stat-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    statsObserver.observe(statsSection);
}

// Animate project cards on scroll
const projectsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const projectCards = entry.target.querySelectorAll('.project-card');
            projectCards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }
    });
}, { threshold: 0.1 });

const projectsSection = document.querySelector('.projects-grid');
if (projectsSection) {
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    projectsObserver.observe(projectsSection);
}

// Animate timeline items
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const timelineItems = entry.target.querySelectorAll('.timeline-item');
            timelineItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, index * 200);
            });
        }
    });
}, { threshold: 0.1 });

const timelineSection = document.querySelector('.timeline');
if (timelineSection) {
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    timelineObserver.observe(timelineSection);
}

// Active Nav Link Highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add hover effect to skills
document.querySelectorAll('.skill-item').forEach(skill => {
    skill.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });

    skill.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Contact form validation (if form is added later)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Console welcome message
console.log('%c👋 Welcome to Om Sawant\'s Portfolio!', 'color: #06b6d4; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with modern web technologies and a passion for innovation.', 'color: #3b82f6; font-size: 12px;');