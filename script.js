// Navbar functionality
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinksContainer = document.querySelector('.nav-links');

// Sticky navbar with scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update active nav link based on scroll position
    updateActiveNavLink();

    // Toggle scroll-to-top button
    toggleScrollTopButton();
});

// Mobile menu toggle
mobileToggle.addEventListener('click', () => {
    const isOpen = navLinksContainer.classList.toggle('active');
    mobileToggle.classList.toggle('active', isOpen);
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinksContainer.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    const isClickInNavbar = navbar.contains(e.target);
    const isMenuOpen = navLinksContainer.classList.contains('active');
    if (!isClickInNavbar && isMenuOpen) {
        mobileToggle.classList.remove('active');
        navLinksContainer.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
    }
});

// Close mobile menu with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const isMenuOpen = navLinksContainer.classList.contains('active');
        if (isMenuOpen) {
            mobileToggle.classList.remove('active');
            navLinksContainer.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
            mobileToggle.focus();
        }
    }
});

// Smooth scroll and active link highlighting
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ============================================================
// Contact form -> open a pre-filled email (no backend required)
// ============================================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('cf-name').value.trim();
        const email = document.getElementById('cf-email').value.trim();
        const message = document.getElementById('cf-message').value.trim();

        if (!name || !email || !message) {
            status.textContent = 'Please fill in your name, email, and message.';
            status.className = 'form-status error';
            return;
        }

        const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        const toEmail = (window.PROFILE_DATA && window.PROFILE_DATA.contact.email) || 'praveenkumarrajasekaran93@gmail.com';
        window.location.href = `mailto:${toEmail}?subject=${subject}&body=${body}`;

        status.textContent = 'Thanks! Your email app should open with the message ready to send.';
        status.className = 'form-status success';
        form.reset();
    });
}

// Scroll-to-top button
const scrollTopBtn = document.getElementById('scrollTop');

function toggleScrollTopButton() {
    if (!scrollTopBtn) return;
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
}

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ============================================================
// Render website sections from the master profile data
// (profile-data.js). Editing the master updates the site here.
// ============================================================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
    });
}, { threshold: 0.08 });

function esc(s) {
    return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// '~/ai-infrastructure' -> 'AI Infrastructure'
function groupLabel(dir) {
    return dir.replace('~/', '').split('-')
        .map((w) => (w === 'ai' || w === 'bi' || w === 'os' ? w.toUpperCase() : w === 'devops' ? 'DevOps' : w === 'and' ? '&' : w.charAt(0).toUpperCase() + w.slice(1)))
        .join(' ');
}

function fill(selector, html) {
    const el = document.querySelector(selector);
    if (el) el.innerHTML = html;
}

function list(items, fn) {
    return (items || []).map(fn).join('');
}

function featuredCerts() {
    return (window.PROFILE_DATA.certifications || []).filter((c) => c.badge);
}

function renderHero() {
    const P = window.PROFILE_DATA;
    const id = P.identity;
    fill('.availability-badge', '<span class="status-dot" aria-hidden="true"></span>' + esc(id.availability));
    fill('.hero-roles', list(id.headline, (r) => '<span>' + esc(r) + '</span>'));
    fill('.hero-description', esc(id.heroDescription));
    fill('.hero-badges', list(featuredCerts(), (c) =>
        '<a class="hero-badge" href="#certifications">' +
            '<img src="' + esc(c.badge) + '" alt="' + esc(c.detail) + ' badge" width="160" height="160">' +
            '<span>' + esc(c.issuer) + ' ' + esc(c.name) + '</span>' +
        '</a>'));
    fill('.hero-stats', list(P.stats, (s) =>
        '<div class="stat"><dt>' + esc(s.label) + '</dt><dd>' + esc(s.value) + '</dd></div>'));
}

function renderAbout() {
    const a = window.PROFILE_DATA.about;
    const sp = window.PROFILE_DATA.specialty;
    fill('#about .specialty',
        '<p class="card-note">' + esc(sp.label) + '</p>' +
        '<h3>' + esc(sp.title) + '</h3>' +
        '<ul>' + list(sp.points, (p) => '<li><strong>' + esc(p.title) + '</strong>' + esc(p.text) + '</li>') + '</ul>');
    fill('#about .about-text',
        '<h3>' + esc(a.role) + '</h3>' +
        list(a.paragraphs, (p) => '<p>' + esc(p) + '</p>') +
        '<ul class="chips">' + list(a.highlights, (h) => '<li>' + esc(h) + '</li>') + '</ul>');
    fill('#about .about-badges', list(a.awards, (w) => '<li>' + esc(w) + '</li>'));
}

function renderExpertise() {
    const P = window.PROFILE_DATA;
    fill('.expertise-grid', list(P.expertise, (x) =>
        '<article class="card expertise-card reveal">' +
            '<p class="card-note">' + esc(x.note) + '</p>' +
            '<h3>' + esc(x.title) + '</h3>' +
            '<ul>' + list(x.points, (p) => '<li>' + esc(p) + '</li>') + '</ul>' +
        '</article>'));
    fill('.skill-matrix', list(P.skillMatrix, (g) =>
        '<div class="matrix-row reveal">' +
            '<h4>' + esc(groupLabel(g.dir)) + '</h4>' +
            '<ul class="chips">' + list(g.items, (i) => '<li>' + esc(i) + '</li>') + '</ul>' +
        '</div>'));
}

function timelineItem(dates, title, sub, body) {
    return '<article class="timeline-item reveal">' +
        '<p class="timeline-date">' + esc(dates) + '</p>' +
        '<div class="card">' +
            '<h3>' + esc(title) + '</h3>' +
            '<p class="timeline-company">' + esc(sub) + '</p>' +
            body +
        '</div>' +
    '</article>';
}

function renderExperience() {
    fill('#experience .timeline', list(window.PROFILE_DATA.experience, (e) =>
        timelineItem(e.dates, e.role, e.company,
            '<ul class="timeline-list">' + list(e.bullets, (b) => '<li>' + esc(b) + '</li>') + '</ul>')));
}

function renderEducation() {
    fill('#education .timeline', list(window.PROFILE_DATA.education, (ed) =>
        timelineItem(ed.dates, ed.degree + ', ' + ed.field, ed.institution,
            list(ed.notes, (n) => '<p>' + esc(n) + '</p>'))));
}

function renderProjects() {
    fill('#projects .projects-grid', list(window.PROFILE_DATA.projects, (pr) =>
        '<article class="card project-card reveal">' +
            '<h3>' + esc(pr.name) + '</h3>' +
            '<p>' + esc(pr.description) + '</p>' +
            '<ul class="chips">' + list(pr.tags, (t) => '<li>' + esc(t) + '</li>') + '</ul>' +
        '</article>'));
}

function renderCertifications() {
    fill('.certs-featured', list(featuredCerts(), (c) =>
        '<article class="card cert-feature reveal">' +
            '<img src="' + esc(c.badge) + '" alt="' + esc(c.detail) + ' badge" width="150" height="150">' +
            '<div>' +
                '<p class="card-note">' + esc(c.issuer) + '</p>' +
                '<h3>' + esc(c.name) + '</h3>' +
                '<p>' + esc(c.detail) + '</p>' +
                (c.verifyUrl ? '<a href="' + esc(c.verifyUrl) + '" target="_blank" rel="noopener noreferrer">Verify credential →</a>' : '') +
            '</div>' +
        '</article>'));
    fill('.certifications-grid', list(window.PROFILE_DATA.certifications.filter((c) => !c.badge), (c) =>
        '<article class="card cert-card reveal">' +
            '<h3>' + esc(c.name) + '</h3>' +
            '<p>' + esc(c.detail) + '</p>' +
        '</article>'));
}

function renderContact() {
    const P = window.PROFILE_DATA;
    const c = P.contact;
    fill('#contact .contact-info h3', esc(P.contactIntro.heading));
    fill('#contact .contact-info > p', esc(P.contactIntro.text));
    const item = (label, value) => '<div class="contact-item"><span>' + label + '</span>' + value + '</div>';
    fill('#contact .contact-details',
        item('Phone', '<a href="tel:' + esc(c.phoneLink) + '">' + esc(c.phone) + '</a>') +
        item('Email', '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>') +
        item('Location', '<p>' + esc(c.location) + '</p>'));
}

function renderSite() {
    if (!window.PROFILE_DATA) return;
    renderHero();
    renderAbout();
    renderExpertise();
    renderExperience();
    renderProjects();
    renderCertifications();
    renderEducation();
    renderContact();
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
}

// ============ Download profile modal ============
const downloadFab = document.getElementById('downloadFab');
const downloadModal = document.getElementById('downloadModal');
const dlTemplateList = document.getElementById('dlTemplateList');
let dlLastFocused = null;

// Small download arrow used inside each card
function dlIconMarkup() {
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>';
}

// A friendly filename for the saved download, e.g. PraveenKumar_Amazon.pdf
function dlFileName(template) {
    const base = 'PraveenKumar_' + String(template.label).replace(/[^a-z0-9]+/gi, '_').replace(/^_+|_+$/g, '');
    return base + '.pdf';
}

// ------------------------------------------------------------
// Map the master PROFILE_DATA into the flat shape the PDF layouts
// expect. This is the SINGLE mapping used for every template, so
// all downloads always reflect the latest data. (The keys here are
// what the layout builders in resume-pdf.js read from.)
// ------------------------------------------------------------
function buildResumeData() {
    const P = window.PROFILE_DATA;
    if (!P) return {};
    const c = P.contact || {};
    const matrix = P.skillMatrix || [];
    return {
        fullName: P.identity.fullName,
        title: P.identity.title,
        summary: P.identity.summary,
        email: c.email, phone: c.phone, location: c.location,
        linkedin: c.linkedin, github: c.github,
        experience: (P.experience || []).map((e) => ({
            role: e.role, company: e.company, dates: e.dates, bullets: (e.bullets || []).slice()
        })),
        skillGroups: matrix.map((g) => ({
            label: groupLabel(g.dir),
            items: (g.items || []).join(', ')
        })),
        skillsInline: matrix.reduce((a, g) => a.concat(g.items || []), []).join('  •  '),
        projects: (P.projects || []).map((pr) => ({
            name: pr.name, description: pr.description, techInline: (pr.tags || []).join(', ')
        })),
        certifications: (P.certifications || []).map((ct) => ({ name: ct.name, detail: ct.detail })),
        education: (P.education || []).map((ed) => ({
            degree: ed.degree, field: ed.field, institution: ed.institution,
            dates: ed.dates, notesInline: (ed.notes || []).join('; ')
        }))
    };
}

// Download a template. Two kinds:
//   • static file  (template.file set)  → download that ready-made PDF as-is
//   • generated     (otherwise)         → build a PDF from the latest master data
function generateResume(template, cardEl) {
    if (template.file) {
        downloadStaticResume(template, cardEl);
        return;
    }
    generatePdfResume(template, cardEl);
}

// Download a pre-made PDF (e.g. an exported resume) straight from the server.
function downloadStaticResume(template, cardEl) {
    if (cardEl) cardEl.classList.add('is-loading');
    dlSetStatus('Downloading your ' + template.label + ' resume…', 'working');
    try {
        const a = document.createElement('a');
        a.href = template.file;
        a.download = dlFileName(template);
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        dlSetStatus('Downloaded ✓  Your ' + template.label + ' resume is ready.', 'success');
        setTimeout(closeDownloadModal, 1200);
    } catch (err) {
        dlSetStatus('Sorry — could not download that file. See console for details.', 'error');
        // eslint-disable-next-line no-console
        console.error('Resume download failed:', err);
    } finally {
        if (cardEl) cardEl.classList.remove('is-loading');
    }
}

// Build the chosen layout as a PDF from the latest master data and download it.
// Fully client-side via pdfmake (vendor/pdfmake.min.js + vfs_fonts.js) — no fetch,
// no server, works the same on GitHub Pages and offline.
function generatePdfResume(template, cardEl) {
    const pdfMake = window.pdfMake;
    const buildDoc = window.buildResumePdfDoc;

    if (!pdfMake || typeof pdfMake.createPdf !== 'function' || typeof buildDoc !== 'function') {
        dlSetStatus('Resume engine not loaded. Please refresh and try again.', 'error');
        return;
    }
    if (cardEl) cardEl.classList.add('is-loading');
    dlSetStatus('Building your ' + template.label + ' resume…', 'working');

    try {
        const docDefinition = buildDoc(template.id, buildResumeData());
        pdfMake.createPdf(docDefinition).download(dlFileName(template), () => {
            dlSetStatus('Downloaded ✓  Your ' + template.label + ' resume is ready.', 'success');
            setTimeout(closeDownloadModal, 1200);
            if (cardEl) cardEl.classList.remove('is-loading');
        });
    } catch (err) {
        dlSetStatus('Sorry — could not build that resume. See console for details.', 'error');
        // eslint-disable-next-line no-console
        console.error('Resume generation failed:', err);
        if (cardEl) cardEl.classList.remove('is-loading');
    }
}

function dlSetStatus(msg, kind) {
    const el = document.getElementById('dlStatus');
    if (!el) return;
    el.textContent = msg;
    el.className = 'dl-status' + (kind ? ' dl-status-' + kind : '');
}

function renderTemplates() {
    if (!dlTemplateList) return;
    const list = Array.isArray(window.RESUME_TEMPLATES) ? window.RESUME_TEMPLATES : [];
    if (!list.length) {
        dlTemplateList.innerHTML = '<p class="dl-card-desc">No templates configured yet. Add entries to resume-templates.js.</p>';
        return;
    }
    dlTemplateList.innerHTML = list.map((t) => {
        const badge = t.isDefault ? '<span class="dl-badge">Default</span>' : '';
        const icon = t.icon ? t.icon : '📄';
        return (
            '<button type="button" class="dl-card" data-dl-id="' + t.id + '">' +
                '<span class="dl-card-icon" aria-hidden="true">' + icon + '</span>' +
                '<span class="dl-card-body">' +
                    '<span class="dl-card-title">' + t.label + ' ' + badge + '</span>' +
                    '<span class="dl-card-desc">' + (t.description || '') + '</span>' +
                '</span>' +
                '<span class="dl-card-cta" aria-hidden="true">' + dlIconMarkup() + '</span>' +
            '</button>'
        );
    }).join('');
    verifyTemplateAvailability(list);
}

// Disable any card we can't fulfil: a generated template needs a matching
// layout builder; a static template needs its file to exist (HEAD-checked
// on served sites, skipped on file:// where HEAD isn't reliable).
function verifyTemplateAvailability(list) {
    const builders = window.RESUME_PDF_BUILDERS || {};
    list.forEach((t) => {
        if (t.file) {
            if (location.protocol === 'file:') return;
            fetch(t.file, { method: 'HEAD' })
                .then((res) => { if (!res.ok) markUnavailable(t.id); })
                .catch(() => { /* network/permission hiccup — leave the card enabled */ });
        } else if (!builders[t.id]) {
            markUnavailable(t.id);
        }
    });
}

function markUnavailable(id) {
    if (!dlTemplateList) return;
    const card = dlTemplateList.querySelector('[data-dl-id="' + id + '"]');
    if (!card) return;
    card.classList.add('is-unavailable');
    card.setAttribute('disabled', 'disabled');
    card.setAttribute('aria-disabled', 'true');
    const desc = card.querySelector('.dl-card-desc');
    if (desc) desc.textContent = 'Coming soon — layout not available yet.';
}

function openDownloadModal() {
    if (!downloadModal) return;
    dlLastFocused = document.activeElement;
    downloadModal.classList.add('open');
    downloadModal.setAttribute('aria-hidden', 'false');
    if (downloadFab) downloadFab.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const first = downloadModal.querySelector('.dl-card:not(.is-unavailable), .dl-modal-close');
    if (first) first.focus();
}

function closeDownloadModal() {
    if (!downloadModal) return;
    downloadModal.classList.remove('open');
    downloadModal.setAttribute('aria-hidden', 'true');
    if (downloadFab) downloadFab.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (dlLastFocused && typeof dlLastFocused.focus === 'function') dlLastFocused.focus();
}

function initDownloadModal() {
    if (!downloadFab || !downloadModal) return;
    renderTemplates();

    document.querySelectorAll('#downloadFab, [data-dl-open]').forEach((el) => {
        el.addEventListener('click', openDownloadModal);
    });

    downloadModal.querySelectorAll('[data-dl-close]').forEach((el) => {
        el.addEventListener('click', closeDownloadModal);
    });

    // Generate + download the picked template with the latest master data
    if (dlTemplateList) {
        dlTemplateList.addEventListener('click', (e) => {
            const card = e.target.closest('.dl-card');
            if (!card || card.classList.contains('is-unavailable') || card.classList.contains('is-loading')) return;
            const id = card.getAttribute('data-dl-id');
            const template = (window.RESUME_TEMPLATES || []).find((t) => t.id === id);
            if (template) generateResume(template, card);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && downloadModal.classList.contains('open')) {
            closeDownloadModal();
        }
    });
}

// Keep footer year current
function setFooterYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderSite();
    initContactForm();
    setFooterYear();
    updateActiveNavLink();
    toggleScrollTopButton();
    initDownloadModal();
});
