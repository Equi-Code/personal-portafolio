
// ── SPLASH
window.addEventListener('load', () => {
    setTimeout(() => { document.getElementById('splash').classList.add('hidden') }, 2200)
})

// ── NAV scroll
const nav = document.querySelector('.nav')
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40), { passive: true })

// ── HAMBURGER
const hamburger = document.getElementById('hamburger')
const mobileNav = document.getElementById('mobile-nav')
const mobileLinks = document.querySelectorAll('.mobile-link,.mobile-cta')
hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open')
    mobileNav.classList.toggle('open', open)
    hamburger.setAttribute('aria-expanded', open)
    document.body.style.overflow = open ? 'hidden' : ''
})
mobileLinks.forEach(l => l.addEventListener('click', () => {
    hamburger.classList.remove('open')
    mobileNav.classList.remove('open')
    hamburger.setAttribute('aria-expanded', 'false')
    document.body.style.overflow = ''
}))

// ── SCROLL REVEAL
const ro = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target) } })
}, { threshold: .12, rootMargin: '0px 0px -40px 0px' })
document.querySelectorAll('.reveal,.reveal-left').forEach(el => ro.observe(el))

// ── FORM
function submitForm(e) {
    e.preventDefault()
    const btn = document.getElementById('submit-btn')
    btn.textContent = '✓ Mensaje enviado!'
    btn.style.background = 'linear-gradient(135deg,#4ade80,#22c55e)'
    btn.disabled = true
    setTimeout(() => {
        btn.textContent = 'Enviar mensaje →'
        btn.style.background = ''
        btn.disabled = false
        e.target.reset()
    }, 3500)
}

// ── THEME TOGGLE
const themeToggle = document.getElementById('themeToggle')
const root = document.documentElement
const saved = localStorage.getItem('equicode-theme') || 'dark'
root.setAttribute('data-theme', saved)
// Set correct photo immediately on load
document.addEventListener('DOMContentLoaded', () => {
    const img = document.getElementById('hero-photo')
    if (img && saved === 'dark') img.src = img.dataset.dark
})
themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme')
    const next = current === 'dark' ? 'light' : 'dark'
    root.setAttribute('data-theme', next)
    localStorage.setItem('equicode-theme', next)
    swapPhoto(next)
})

function swapPhoto(theme) {
    const img = document.getElementById('hero-photo')
    if (!img) return
    img.classList.add('swapping')
    setTimeout(() => {
        img.src = theme === 'light' ? img.dataset.light : img.dataset.dark
        img.classList.remove('swapping')
    }, 280)
}

// ── i18n
const i18n = {
    es: {
        'splash-name': 'EquiCode',
        'available-label': ' Disponible para proyectos',
        'hero-desc': 'Transformo ideas en experiencias digitales modernas, accesibles y escalables. Frontend con React, interfaces que conectan con las personas.',
        'about-p1': 'Soy <strong>Ezequiel Riente</strong>, Desarrollador Web Frontend apasionado por transformar ideas en experiencias digitales únicas. Mi objetivo es crear sitios web modernos, accesibles y fáciles de usar.',
        'about-p2': 'Vengo de 13 años en el sector financiero como agente bursátil, lo que me da una mirada única: entiendo tanto el código como el impacto real en el negocio. Esa combinación me hace un desarrollador que piensa en resultados.',
        'about-c1': 'Código limpio, escalable y bien documentado. Performance optimizada.',
        'about-c2': 'Interfaces intuitivas que convierten visitantes en clientes. Diseño que comunica.',
        'about-c3': 'Responsive real — no solo que "se ve bien" en mobile. Probado en dispositivos reales.',
        'about-c4': 'Actualizaciones constantes, entregas en tiempo y explicaciones sin tecnicismos innecesarios.',
        'profile-desc': 'Combinación única de <strong>13 años en el sector financiero</strong> con formación intensiva en desarrollo web.',
        'contact-desc': '¿Tenés un proyecto en mente? Hablemos. Estoy disponible para proyectos freelance, colaboraciones y trabajo remoto.',
        'availability-val': 'Lun–Vie · 9:00–18:00 ART',
        'footer-copy': '© 2025 Ezequiel Riente — Todos los derechos reservados',
        'photo-badge': '● Disponible',
        'profile-avail': 'Proyectos freelance & remoto',
        'form-name-ph': 'Tu nombre',
        'form-email-ph': 'tu@email.com',
        'form-subject-ph': '¿En qué te puedo ayudar?',
        'form-msg-ph': 'Contame sobre tu proyecto...',
        'submit-default': 'Enviar mensaje →',
        'submit-sent': '✓ Mensaje enviado!',
    },
    en: {
        'splash-name': 'EquiCode',
        'available-label': ' Available for projects',
        'hero-desc': 'I turn ideas into modern, accessible and scalable digital experiences. React frontend, interfaces that connect with people.',
        'about-p1': 'I\'m <strong>Ezequiel Riente</strong>, a Frontend Web Developer passionate about turning ideas into unique digital experiences. My goal is to create modern, accessible and easy-to-use websites.',
        'about-p2': 'I come from 13 years in the financial sector as a stockbroker, which gives me a unique perspective: I understand both the code and the real business impact. That combination makes me a developer who thinks in results.',
        'about-c1': 'Clean, scalable and well-documented code. Optimized performance.',
        'about-c2': 'Intuitive interfaces that convert visitors into clients. Design that communicates.',
        'about-c3': 'Real responsive — not just "looks good" on mobile. Tested on real devices.',
        'about-c4': 'Constant updates, on-time deliveries and explanations without unnecessary jargon.',
        'profile-desc': 'Unique combination of <strong>13 years in the financial sector</strong> with intensive web development training.',
        'contact-desc': 'Have a project in mind? Let\'s talk. I\'m available for freelance projects, collaborations and remote work.',
        'availability-val': 'Mon–Fri · 9:00–18:00 ART',
        'footer-copy': '© 2025 Ezequiel Riente — All rights reserved',
        'photo-badge': '● Available',
        'profile-avail': 'Freelance & remote projects',
        'form-name-ph': 'Your name',
        'form-email-ph': 'you@email.com',
        'form-subject-ph': 'How can I help you?',
        'form-msg-ph': 'Tell me about your project...',
        'submit-default': 'Send message →',
        'submit-sent': '✓ Message sent!',
    }
}

function setLang(lang) {
    const root = document.documentElement
    root.setAttribute('data-lang', lang)
    localStorage.setItem('equicode-lang', lang)

    // 🔥 IMPORTANTE: usar innerHTML (no textContent)
    document.querySelectorAll('[data-es]').forEach(el => {
        const txt = lang === 'es' ? el.dataset.es : el.dataset.en
        if (txt !== undefined) el.innerHTML = txt
    })

    // botones idioma
    document.querySelectorAll('.lang-btn').forEach(btn => {
        const isActive = btn.textContent.trim().toLowerCase() === lang
        btn.classList.toggle('active', isActive)
        btn.setAttribute('aria-pressed', isActive)
    })

    // placeholders
    const t = i18n[lang]
    const fName = document.getElementById('f-name')
    const fEmail = document.getElementById('f-email')
    const fSubject = document.getElementById('f-subject')
    const fMsg = document.getElementById('f-message')

    if (fName) fName.placeholder = t['form-name-ph']
    if (fEmail) fEmail.placeholder = t['form-email-ph']
    if (fSubject) fSubject.placeholder = t['form-subject-ph']
    if (fMsg) fMsg.placeholder = t['form-msg-ph']

    // botón submit
    const btn = document.getElementById('submit-btn')
    if (btn && !btn.disabled) btn.textContent = t['submit-default']

    // SEO
    document.documentElement.setAttribute('lang', lang)
}

// ── INIT (🔥 FIX IMPORTANTE)
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('equicode-lang') || 'es'
    setLang(savedLang)
})

// ── EVENTOS BOTONES
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.textContent.trim().toLowerCase()
        setLang(lang)
    })
})



// ── ACTIVE NAV
const sections = document.querySelectorAll('section[id]')
const navAnchors = document.querySelectorAll('.nav-links a')
window.addEventListener('scroll', () => {
    let cur = ''
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id })
    navAnchors.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--c-text)' : 'var(--c-muted)'
        a.style.background = a.getAttribute('href') === '#' + cur ? 'rgba(255,255,255,.06)' : ''
    })
}, { passive: true })

document.addEventListener("DOMContentLoaded", () => {

    // ─────────────────────────────
    // 🚀 INIT EMAILJS
    // ─────────────────────────────
    emailjs.init("dC5vxb2pTCCQgnEew");

    const form = document.getElementById("contact-form");

    if (!form) return;

    // ─────────────────────────────
    // 💾 GUARDAR FORM ORIGINAL
    // ─────────────────────────────
    const originalForm = form.innerHTML;

    // ─────────────────────────────
    // 🔎 VALIDACIÓN SIMPLE
    // ─────────────────────────────
    function validateForm() {

        const name = form.querySelector('[name="name"]').value.trim();
        const email = form.querySelector('[name="email"]').value.trim();
        const message = form.querySelector('[name="message"]').value.trim();

        if (!name || !email || !message) {

            showError(`
                <h2>⚠️ Faltan datos</h2>
                <p>Completá todos los campos obligatorios.</p>
                <button id="retry-btn" class="retry-btn">
                    Volver a completar
                </button>
            `);

            return false;
        }

        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!emailValid) {

            showError(`
                <h2>⚠️ Email inválido</h2>
                <p>Ingresá un email válido.</p>
                <button id="retry-btn" class="retry-btn">
                    Volver a completar
                </button>
            `);

            return false;
        }

        return true;
    }

    // ─────────────────────────────
    // ❌ UI ERROR
    // ─────────────────────────────
    function showError(content) {

        form.innerHTML = `
            <div class="form-error">
                ${content}
            </div>
        `;

        const retryBtn = document.getElementById("retry-btn");

        if (retryBtn) {
            retryBtn.addEventListener("click", restoreForm);
        }
    }

    // ─────────────────────────────
    // 🔄 RESTORE FORM
    // ─────────────────────────────
    function restoreForm() {

        form.innerHTML = originalForm;

        attachSubmitEvent();
    }

    // ─────────────────────────────
    // ✅ SUCCESS UI
    // ─────────────────────────────
    function showSuccess() {

        form.innerHTML = `
            <div class="form-success">
                <h2>🚀 Mensaje enviado</h2>
                <p>
                    Gracias por contactarte.<br>
                    Te voy a responder en menos de 24hs.
                </p>

                <div class="success-loader"></div>

                <small>
                    Volviendo al formulario...
                </small>
            </div>
        `;

        setTimeout(() => {
            restoreForm();
        }, 3500);
    }

    // ─────────────────────────────
    // 🚀 SUBMIT EVENT
    // ─────────────────────────────
    function attachSubmitEvent() {

        const currentForm = document.getElementById("contact-form");

        currentForm.addEventListener("submit", async (e) => {

            e.preventDefault();

            if (!validateForm()) return;

            const btn = document.getElementById("submit-btn");

            btn.textContent = "Enviando...";
            btn.disabled = true;

            try {

                // ───────────────── NETLIFY
                await fetch("/", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    },
                    body: new URLSearchParams(new FormData(currentForm)).toString()
                });

                // ───────────────── EMAILJS
                await emailjs.send(
                    "service_3p4y36q",
                    "template_5dsmbz1",
                    {
                        from_name: currentForm.name.value,
                        reply_to: currentForm.email.value,
                        subject: currentForm.subject.value,
                        message: currentForm.message.value
                    }
                );

                // ✅ SUCCESS
                showSuccess();

            } catch (error) {

                console.error("EMAILJS ERROR:", error);

                showError(`
                    <h2>⚠️ Error al enviar</h2>
                    <p>
                        Hubo un problema al enviar el mensaje.<br>
                        Probá nuevamente o escribime por WhatsApp.
                    </p>

                    <button id="retry-btn" class="retry-btn">
                        Volver a completar
                    </button>
                `);
            }
        });
    }

    // 🚀 INIT
    attachSubmitEvent();

});


// document.addEventListener("DOMContentLoaded", () => {

//     emailjs.init("dC5vxb2pTCCQgnEew");

//     const form = document.getElementById("contact-form");
//     const btn = document.getElementById("submit-btn");

//     if (!form) return;

//     form.addEventListener("submit", async (e) => {
//         e.preventDefault();

//         btn.textContent = "Enviando...";
//         btn.disabled = true;

//         try {

//             // ───── NETLIFY
//             await fetch("/", {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/x-www-form-urlencoded"
//                 },
//                 body: new URLSearchParams(new FormData(form)).toString()
//             });

//             // ───── EMAILJS
//             await emailjs.send(
//                 "service_3p4y36q",
//                 "template_5dsmbz1",
//                 {
//                     from_name: form.name.value,
//                     reply_to: form.email.value,
//                     subject: form.subject.value,
//                     message: form.message.value
//                 }
//             );

//             // ───── SUCCESS
//             form.innerHTML = `
//                 <div class="form-success">
//                     <h2>🚀 Mensaje enviado</h2>
//                     <p>Te voy a responder en menos de 24hs.</p>
//                 </div>
//             `;

//         } catch (error) {

//             console.error("EMAILJS ERROR:", error);

//             form.innerHTML = `
//                 <div class="form-error">
//                     <h2>⚠️ Error</h2>
//                     <p>Hubo un problema al enviar. Probá nuevamente o escribime por WhatsApp.</p>
//                 </div>
//             `;

//         }

//     });

// });



//                 console.log({
//                     from_name: form.name.value,
//                     reply_to: form.email.value,
//                     subject: form.subject.value,
//                     message: form.message.value
//                 });