// Rain Effect
const canvas = document.getElementById('rain');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const raindrops = [];
const maxRaindrops = 150;

class Raindrop {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.speed = Math.random() * 3 + 2;
        this.length = Math.random() * 20 + 10;
        this.opacity = Math.random() * 0.5 + 0.3;
    }

    update() {
        this.y += this.speed;
        if (this.y > canvas.height) {
            this.y = -this.length;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.beginPath();
        const gradient = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.length);
        gradient.addColorStop(0, `rgba(100, 150, 255, ${this.opacity})`);
        gradient.addColorStop(1, `rgba(100, 150, 255, 0)`);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1;
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x, this.y + this.length);
        ctx.stroke();
    }
}

// Inisialisasi raindrops
for (let i = 0; i < maxRaindrops; i++) {
    raindrops.push(new Raindrop());
}

function animateRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    raindrops.forEach(drop => {
        drop.update();
        drop.draw();
    });
    
    requestAnimationFrame(animateRain);
}

animateRain();

// Resize canvas saat window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Smooth scrolling untuk navigasi
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animasi pada skill list saat di-hover
const skillItems = document.querySelectorAll('.skills-list li');
skillItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(10px)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
    });
});

// Parallax effect pada profile image
const profileImage = document.querySelector('.profile-image');
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
});

function animateProfile() {
    if (profileImage) {
        const currentX = parseFloat(profileImage.style.transform?.match(/translateX\(([-\d.]+)px\)/)?.[1] || 0);
        const currentY = parseFloat(profileImage.style.transform?.match(/translateY\(([-\d.]+)px\)/)?.[1] || 0);
        
        const newX = currentX + (mouseX - currentX) * 0.1;
        const newY = currentY + (mouseY - currentY) * 0.1;
        
        profileImage.style.transform = `translateX(${newX}px) translateY(${newY}px)`;
    }
    requestAnimationFrame(animateProfile);
}

animateProfile();

// Active state untuk navigation dengan smooth transition
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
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

// Intersection Observer untuk animasi saat scroll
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

// Observe semua elemen yang akan di-animate
document.querySelectorAll('.about-column, .skills-list li').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Logo dan social icons glow effect
const glowElements = document.querySelectorAll('.logo-icon, .social-icon');
glowElements.forEach(el => {
    el.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 0 30px rgba(64, 150, 255, 0.8)';
    });
    
    el.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
    });
});

// Console message
console.log('%c🌧️ Portfolio website loaded successfully!', 'color: #4096ff; font-size: 16px; font-weight: bold;');
console.log('%cDesigned with 💙 Dark Blue Theme', 'color: #4096ff; font-size: 12px;');