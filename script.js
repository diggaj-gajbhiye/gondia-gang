// ===========================
// GONDIA GANG — MAIN SCRIPT
// ===========================

// ── Particle Canvas
const canvas = document.getElementById('particles-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animFrame;

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    const PARTICLE_COUNT = window.innerWidth < 768 ? 40 : 80;

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.6;
            this.vy = (Math.random() - 0.5) * 0.6;
            this.size = Math.random() * 2 + 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.color = Math.random() > 0.6 ? '255,107,0' : '255,255,255';
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    const connectParticles = () => {
        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.strokeStyle = `rgba(255,107,0,${0.08 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    };

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        connectParticles();
        animFrame = requestAnimationFrame(animate);
    };
    animate();
}

// ── Header Scroll Sticky
const header = document.getElementById('header');
if (header) {
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
    });
}

// ── Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const menuIcon = document.getElementById('menuIcon');
if (menuToggle) {
    const navbarCollapse = document.getElementById('navbarNav');
    menuToggle.addEventListener('click', () => {
        const isOpen = navbarCollapse.classList.contains('show');
        menuIcon.className = isOpen ? 'fas fa-bars' : 'fas fa-times';
    });
}

// ── Counter Animation
const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const update = () => {
        current += step;
        if (current >= target) {
            el.textContent = target.toLocaleString();
            return;
        }
        el.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(update);
    };
    update();
};

// ── Scroll Reveal + Counters
const scrollRevealEls = document.querySelectorAll('.scroll-reveal');
const counterEls = document.querySelectorAll('.stat-num');
let countersStarted = false;

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

scrollRevealEls.forEach(el => revealObserver.observe(el));

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
            countersStarted = true;
            counterEls.forEach(el => animateCounter(el));
        }
    });
}, { threshold: 0.5 });

counterEls.forEach(el => counterObserver.observe(el));

// ── Phone Reel Auto-Rotator
const reelSlides = document.querySelectorAll('.reel-slide');
if (reelSlides.length > 0) {
    let currentReel = 0;
    setInterval(() => {
        reelSlides[currentReel].classList.remove('active');
        currentReel = (currentReel + 1) % reelSlides.length;
        reelSlides[currentReel].classList.add('active');
    }, 2500);
}

// ── Navbar Active Link on Scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.gg-nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) {
            current = sec.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') && link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// ── Content Filter (content.html)
const filterTabs = document.querySelectorAll('.filter-tab');
const contentCards = document.querySelectorAll('.content-item');

filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const filter = tab.getAttribute('data-filter');
        contentCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = '';
                setTimeout(() => card.classList.add('visible'), 10);
            } else {
                card.classList.remove('visible');
                setTimeout(() => { card.style.display = 'none'; }, 400);
            }
        });
    });
});

// ── Contact/Collab Form Handler (PHP fallback)
const collabForm = document.getElementById('collab-form');
if (collabForm) {
    collabForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = collabForm.querySelector('[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Sending...';
        btn.disabled = true;

        // Simulate PHP form submission
        const formData = new FormData(collabForm);

        fetch('contact.php', {
            method: 'POST',
            body: formData
        })
        .then(res => res.json())
        .then(data => {
            showToast(data.success ? '🎉 Message sent! We\'ll reach out soon.' : '❌ Something went wrong. Try WhatsApp!', data.success);
            if (data.success) collabForm.reset();
        })
        .catch(() => {
            // Fallback: redirect to WhatsApp
            const name = formData.get('name') || 'there';
            const business = formData.get('business') || 'my business';
            const msg = encodeURIComponent(`Hi Gondia Gang! I'm ${name} from ${business}. I'm interested in promoting with you. 🔥`);
            window.open(`https://wa.me/91XXXXXXXXXX?text=${msg}`, '_blank');
            showToast('📱 Redirecting you to WhatsApp!', true);
        })
        .finally(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
        });
    });
}

// ── Toast Notification
const showToast = (message, success = true) => {
    const existing = document.querySelector('.gg-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'gg-toast';
    toast.style.cssText = `
        position: fixed; bottom: 30px; right: 30px; z-index: 9999;
        background: ${success ? '#FF6B00' : '#ff3d3d'};
        color: ${success ? '#000' : '#fff'};
        font-family: 'Rajdhani', sans-serif; font-weight: 700;
        padding: 14px 24px; border-radius: 10px;
        font-size: 0.95rem; letter-spacing: 0.5px;
        box-shadow: 0 8px 30px rgba(0,0,0,0.3);
        animation: toastIn 0.4s ease forwards;
        max-width: 320px;
    `;
    toast.textContent = message;

    const style = document.createElement('style');
    style.textContent = '@keyframes toastIn { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }';
    document.head.appendChild(style);

    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = '0.4s'; setTimeout(() => toast.remove(), 400); }, 4000);
};

// ── Dark/Light Mode Toggle
const darkToggle = document.querySelector('.dark-toggle');
if (darkToggle) {
    const savedMode = localStorage.getItem('gg-mode');
    if (savedMode === 'light') {
        document.body.classList.add('light-mode');
        darkToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    darkToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        darkToggle.innerHTML = isLight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('gg-mode', isLight ? 'light' : 'dark');
    });
}

// ── Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ── Cursor Glow Effect (desktop only)
if (window.innerWidth > 991) {
    const glow = document.createElement('div');
    glow.style.cssText = `
        position: fixed; pointer-events: none; z-index: 9998;
        width: 300px; height: 300px; border-radius: 50%;
        background: radial-gradient(circle, rgba(255,107,0,0.06) 0%, transparent 70%);
        transform: translate(-50%, -50%);
        transition: left 0.15s ease, top 0.15s ease;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });
}

console.log('%c🔥 GONDIA GANG 🔥', 'color:#FF6B00;font-size:24px;font-weight:bold;font-family:monospace;');
console.log('%cMaking Gondia Famous — One Meme at a Time 😎', 'color:#fff;font-size:12px;');
