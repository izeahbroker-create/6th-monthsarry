// Data
const startDate = new Date('2025-11-26T00:00:00+08:00'); // PH Time
const timeline = [
    { date: 'First Time we meet', title: 'The Beginning', desc: 'i was so sure that your the one.', icon: 'visibility' },
    { date: 'First Chat', title: 'Late Night Talks', desc: 'i was scared nga di ko ma prove haim how much im sincere.', icon: 'chat_bubble' },
    { date: 'First Date', title: 'A Perfect Day', desc: 'When we are in our favorite spot watching the sunset.', icon: 'beach_access' },
    { date: 'Today', title: 'Happy 6th Monthsary', desc: 'Celebrating every beautiful moment we have shared so far.', icon: 'celebration' }
];

const gallery = [
    'gallery/gallery1.jpeg', // Replace with your .jpg file
    'gallery/gallery2.jpg', // Replace with your .jpg file
    'gallery/gallery3.jpg', // Replace with your .jpg file
    'gallery/gallery4.jpg', // Replace with your .jpg file
    'gallery/gallery5.jpeg', // Replace with your .jpg file
    'gallery/gallery6.jpg'  // Replace with your .jpg file
];

const reasons = [
    { title: 'Your Smile', desc: 'It lights up my darkest days effortlessly.' },
    { title: 'Your Kindness', desc: 'The gentle way you treat everyone around you.' },
    { title: 'Your Voice', desc: 'My absolute favorite sound in the world.' },
    { title: 'Your Support', desc: 'You always believe in me, even when I don\'t.' },
    { title: 'The Way You Care', desc: 'The little things you do that show you love me.' },
    { title: 'Your Laugh', desc: 'The melody that always makes me smile.' },
    { title: 'Your Personality', desc: 'Beautiful inside and out, perfectly unique.' },
    { title: 'Everything', desc: 'I love every single tiny detail about you.' }
];

const memories = [
    { title: 'Our gala in little bagyo', desc: 'this is the time nga ga laag tas little bagyo kasama si ate and it is one of my core memorries.', img: 'memorries/memorry1.jpeg' }, // Replace with your .jpg file
    { title: 'Our first Church date', desc: 'this is the time nga ning adto kus inyohang brgy fully of ka kulba and excited at the same time i love every momment every second sa kani nga adlawa.', img: 'memorries/memorry2.jpeg' }, // Replace with your .jpg file
    { title: 'Favorite Trip', desc: 'this is the time nga ga pa falls ta and im so excited nga di maka himutang kung madayun ba and this is the time nga ga kaligo tas for the first time sa falls pne of my core memories about use.', img: 'memorries/memorry3.jpeg' } // Replace with your .jpg file
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initCursor();
    initMobileMenu();
    generateHearts();
    renderTimeline();
    renderGallery();
    renderReasons();
    renderMemories();
    initScrollReveal();
    setInterval(updateCountdown, 1000);
    updateCountdown();
});

// Mobile Menu
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const links = document.getElementById('nav-links');
    const navItems = links.querySelectorAll('a');

    if (btn) {
        btn.addEventListener('click', () => {
            links.classList.toggle('active');
        });
    }

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth < 768) {
                links.classList.remove('active');
            }
        });
    });
}

// Cursor
function initCursor() {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    const hoverables = document.querySelectorAll('.hoverable, button, a, input');

    document.addEventListener('mousemove', (e) => {
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
        setTimeout(() => {
            ring.style.left = `${e.clientX}px`;
            ring.style.top = `${e.clientY}px`;
        }, 50);
    });

    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });
}

// Navigation
function scrollToInfo(id) {
    const el = document.getElementById(id);
    if(el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Hearts Background
function generateHearts() {
    const container = document.getElementById('hearts-container');
    for(let i=0; i<40; i++) {
        const heart = document.createElement('span');
        heart.classList.add('material-icons', 'floating-entity');
        heart.innerText = 'favorite';
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDuration = `${15 + Math.random() * 25}s`;
        heart.style.animationDelay = `${Math.random() * -20}s`;
        heart.style.fontSize = `${10 + Math.random() * 25}px`;
        container.appendChild(heart);
    }
}

// Countdown
function updateCountdown() {
    const nowStr = new Date().toLocaleString('en-US', { timeZone: 'Asia/Manila' });
    const now = new Date(nowStr);
    
    const distance = now.getTime() - startDate.getTime();
    
    // In case the current date is before start date
    if (distance < 0) {
        document.getElementById('cd-days').innerText = '00';
        document.getElementById('cd-hours').innerText = '00';
        document.getElementById('cd-mins').innerText = '00';
        document.getElementById('cd-secs').innerText = '00';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('cd-days').innerText = String(days).padStart(2, '0');
    document.getElementById('cd-hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').innerText = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').innerText = String(secs).padStart(2, '0');
}

// Render Timeline
function renderTimeline() {
    const container = document.getElementById('timeline');
    timeline.forEach((event, idx) => {
        const d = document.createElement('div');
        d.className = 'timeline-item reveal-child';
        d.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-card hoverable">
                <span class="timeline-date"><span class="material-icons" style="font-size:1rem">${event.icon}</span> ${event.date}</span>
                <h3>${event.title}</h3>
                <p>${event.desc}</p>
            </div>
        `;
        container.appendChild(d);
    });
}

// Render Gallery
function renderGallery() {
    const container = document.getElementById('gallery-grid');
    gallery.forEach(img => {
        const d = document.createElement('div');
        d.className = 'gallery-item reveal-child hoverable';
        d.onclick = () => openLightbox(img);
        d.innerHTML = `
            <img src="${img}" referrerpolicy="no-referrer" alt="Memory">
            <div class="gallery-overlay">
                <span class="material-icons" style="color:white; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5))">fit_screen</span>
            </div>
        `;
        container.appendChild(d);
    });
}

// Render Reasons
function renderReasons() {
    const container = document.getElementById('reasons-grid');
    reasons.forEach((r, idx) => {
        const d = document.createElement('div');
        d.className = 'reason-card reveal-child hoverable';
        d.innerHTML = `
            <div class="reason-inner">
                <div class="reason-front">
                    <span class="reason-num">${idx + 1}</span>
                    <h3 class="reason-title">${r.title}</h3>
                </div>
                <div class="reason-back">
                    <p class="reason-desc">"${r.desc}"</p>
                </div>
            </div>
        `;
        container.appendChild(d);
    });
}

// Render Memories
function renderMemories() {
    const container = document.getElementById('polaroid-grid');
    memories.forEach((m, idx) => {
        const d = document.createElement('div');
        d.className = 'polaroid reveal-child hoverable';
        d.style.transform = `rotate(${idx % 2 === 0 ? '-4deg' : '5deg'})`;
        d.onclick = () => openMemory(m);
        d.innerHTML = `
            <div class="polaroid-img-box">
                <img src="${m.img}" alt="${m.title}">
            </div>
            <p>${m.title}</p>
        `;
        container.appendChild(d);
    });
}

// Scroll Reveal
function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal, .reveal-stagger');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    elements.forEach(el => observer.observe(el));
}

// Modals
function openLightbox(src) {
    const modal = document.getElementById('lightbox-modal');
    document.getElementById('lightbox-img').src = src;
    modal.classList.remove('hidden');
}

function closeLightbox() {
    document.getElementById('lightbox-modal').classList.add('hidden');
}

function openMemory(m) {
    const modal = document.getElementById('memory-modal');
    document.getElementById('memory-title').innerText = m.title;
    document.getElementById('memory-img').src = m.img;
    document.getElementById('memory-desc').innerText = m.desc;
    modal.classList.remove('hidden');
}

function closeMemory() {
    document.getElementById('memory-modal').classList.add('hidden');
}
