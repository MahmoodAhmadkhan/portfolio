/* ─── EmailJS Init ─── */
// Replace these with your real EmailJS credentials
(function() {
    emailjs.init({ publicKey: "RiSQwwbfs0RyMqS_Z" });
})();

function sendEmail() {
    const name = document.getElementById('from_name').value.trim();
    const email = document.getElementById('from_email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const msgEl = document.getElementById('form-msg');

    if (!name || !email || !message) {
        msgEl.textContent = 'Please fill in all required fields.';
        msgEl.className = 'form-msg error';
        return;
    }

    const btn = document.querySelector('.btn-send');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    btn.disabled = true;

    // EmailJS template params — replace service/template IDs
    emailjs.send("service_yhp0q72", "template_ubdoc26", {
        from_name: name,
        from_email: email,
        subject: subject,
        message: message,
        // to_email: "saniafawad24@gmail.com" // ← replace with Sania's real email
    }).then(() => {
        msgEl.textContent = '✓ Message sent! Sania will get back to you soon.';
        msgEl.className = 'form-msg success';
        document.getElementById('from_name').value = '';
        document.getElementById('from_email').value = '';
        document.getElementById('subject').value = '';
        document.getElementById('message').value = '';
    }).catch((err) => {
        console.error(err);
        msgEl.textContent = '✗ Something went wrong. Please try again later.';
        msgEl.className = 'form-msg error';
    }).finally(() => {
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        btn.disabled = false;
    });
}

/* ─── NAV scroll + active link ─── */
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 150) current = s.id;
    });
    navLinks.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === '#' + current) a.classList.add('active');
    });
});

/* ─── Mobile menu ─── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
});

function closeMobile() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
}

/* ─── Fade-in on scroll ─── */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

/* ─── Skill bars animate on scroll ─── */
const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.querySelectorAll('.skill-fill').forEach(fill => {
                fill.style.width = fill.dataset.width + '%';
            });
            barObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.2 });

const skillsSection = document.getElementById('skills');
if (skillsSection) barObserver.observe(skillsSection);