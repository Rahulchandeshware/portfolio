/* =========================================
    DOM ELEMENTS & VARIABLES
    ========================================= */
const themeToggle = document.getElementById('theme-toggle');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navbar = document.querySelector('.navbar');
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links li a');
const body = document.body;

// Typing Effect
const typingTextElement = document.querySelector('.typing-text');
const roles = ["Software Development Engineer in Test", "Automation Tester", "Manual QA Specialist", "Quality Enthusiast"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

/* =========================================
   THEME TOGGLE
   ========================================= */
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
} else {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        body.setAttribute('data-theme', 'dark');
        updateThemeIcon('dark');
    }
}

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

/* =========================================
   MOBILE MENU
   ========================================= */
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

navItems.forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

/* =========================================
   SCROLL SCENARIOS & HEADER
   ========================================= */
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.style.boxShadow = 'var(--glass-shadow)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(li => {
        li.classList.remove('active');
        if (li.getAttribute('href').includes(current)) {
            li.classList.add('active');
        }
    });
});

/* =========================================
   ANIMATIONS (INTERSECTION OBSERVER)
   ========================================= */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';

            if (entry.target.classList.contains('skills-grid')) {
                const progressInfos = entry.target.querySelectorAll('.progress-line');
                progressInfos.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    bar.querySelector('span').style.width = width;
                });
            }
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

// Initial setup for animated elements
document.querySelectorAll('.project-card, .feature-card, .timeline-item').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    observer.observe(el);
});

const skillsGrid = document.querySelector('.skills-grid');
if (skillsGrid) observer.observe(skillsGrid);

/* =========================================
   TYPING EFFECT
   ========================================= */
function typeRole() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        typingTextElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }

    setTimeout(typeRole, typeSpeed);
}

document.addEventListener('DOMContentLoaded', typeRole);

/* =========================================
   TILT EFFECT (VANILLA JS)
   ========================================= */
const tiltCards = document.querySelectorAll('.project-card, .feature-card, .contact-card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5; // Max rotation deg
        const rotateY = ((x - centerX) / centerX) * 5;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});

/* =========================================
   CANVAS PARTICLES BACKGROUND
   ========================================= */
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');

let particlesArray;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = getComputedStyle(document.body).getPropertyValue('--primary-color').trim();
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
    }
    draw() {
        ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--primary-color').trim();
        ctx.globalAlpha = 0.2; // Opacity
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    const numberOfParticles = (canvas.width * canvas.height) / 15000;
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
        // Connect particles
        for (let j = i; j < particlesArray.length; j++) {
            const dx = particlesArray[i].x - particlesArray[j].x;
            const dy = particlesArray[i].y - particlesArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 100) {
                ctx.beginPath();
                ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue('--primary-color').trim();
                ctx.globalAlpha = 0.1;
                ctx.lineWidth = 1;
                ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}

// Re-init particles on theme change to update color
const observerTheme = new MutationObserver(() => {
    initParticles();
});
observerTheme.observe(body, { attributes: true, attributeFilter: ['data-theme'] });

/* =========================================
   HERO INTERACTIONS
   ========================================= */
const heroImg = document.querySelector('.hero-img');
if (heroImg) {
    // Create Bubble Element
    const bubble = document.createElement('div');
    bubble.className = 'speech-bubble';
    bubble.innerText = "Hi! My name is Rahul.";
    heroImg.parentElement.appendChild(bubble);

    // Click Event
    heroImg.addEventListener('click', () => {
        // Toggle Bubble
        bubble.classList.add('active');

        // Hide after 3 seconds
        setTimeout(() => {
            bubble.classList.remove('active');
        }, 3000);

        // TTS (Text to Speech)
        if ('speechSynthesis' in window) {
            // Cancel previous
            window.speechSynthesis.cancel();

            const utterance = new SpeechSynthesisUtterance("Hi! My name is Rahul.");
            utterance.rate = 1;
            utterance.pitch = 1;
            utterance.volume = 1;
            window.speechSynthesis.speak(utterance);
        }
    });
}

initParticles();
animateParticles();

/* =========================================
   RESUME DOWNLOAD
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    const downloadBtn = document.getElementById('download-resume-btn');
    const resumeTemplate = document.querySelector('#resume-template .resume-container');

    if (downloadBtn && resumeTemplate) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();

            // Add a spinner or loading state if desired
            const originalText = downloadBtn.innerHTML;
            downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
            downloadBtn.style.pointerEvents = 'none';

            const opt = {
                margin: 0,
                filename: 'Rahul_Chandeshware_Resume.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            // Generate PDF
            // We use the content of the hidden template. 
            // html2pdf can render it even if hidden parent, but sometimes best to clone/show.
            // Since it's inside display:none parent, checking if html2pdf handles it.
            // If not, we might need to clone it to a visible off-screen div. 
            // Let's try direct first, usually works with 'element' if we pass the readable node.

            html2pdf().set(opt).from(resumeTemplate).save().then(() => {
                downloadBtn.innerHTML = originalText;
                downloadBtn.style.pointerEvents = 'auto';
            }).catch(err => {
                console.error("PDF Generation Error", err);
                downloadBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error';
                setTimeout(() => {
                    downloadBtn.innerHTML = originalText;
                    downloadBtn.style.pointerEvents = 'auto';
                }, 3000);
            });
        });
    }
});
