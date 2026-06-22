const WAITLIST_STORAGE_KEY = 'nexaflow_waitlist';

function getWaitlistEntries() {
    try {
        return JSON.parse(localStorage.getItem(WAITLIST_STORAGE_KEY) || '[]');
    } catch {
        return [];
    }
}

function saveWaitlistEntry(entry) {
    const entries = getWaitlistEntries();
    entries.push({ ...entry, timestamp: new Date().toISOString() });
    localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(entries));
}

function handleHeroForm(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value.trim();
    if (!email) return;

    saveWaitlistEntry({ email });

    const btn = e.target.querySelector('button');
    btn.textContent = 'You\'re on the list!';
    btn.disabled = true;
    e.target.querySelector('input').disabled = true;

    setTimeout(() => {
        document.getElementById('waitlist').scrollIntoView({ behavior: 'smooth' });
    }, 1500);
}

function handleWaitlistForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const entry = {
        name: formData.get('name'),
        email: formData.get('email'),
        company: formData.get('company'),
        size: formData.get('size'),
        use_case: formData.get('use_case'),
    };

    saveWaitlistEntry(entry);

    e.target.hidden = true;
    document.getElementById('waitlist-success').hidden = false;
}

function initMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    toggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

function initSmoothScrollForPricingButtons() {
    document.querySelectorAll('a[href="#waitlist"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('waitlist').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.feature-card, .step, .price-card, .stat').forEach(el => {
        el.classList.add('animate-in');
        observer.observe(el);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('hero-waitlist-form').addEventListener('submit', handleHeroForm);
    document.getElementById('waitlist-form').addEventListener('submit', handleWaitlistForm);
    initMobileMenu();
    initSmoothScrollForPricingButtons();
    initScrollAnimations();
});

const animStyle = document.createElement('style');
animStyle.textContent = `
    .animate-in {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.5s ease, transform 0.5s ease;
    }
    .animate-in.visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(animStyle);
