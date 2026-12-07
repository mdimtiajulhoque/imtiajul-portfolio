const defaults = window.PORTFOLIO_DEFAULTS || {};
let saved = {};
try { saved = JSON.parse(localStorage.getItem('imtiajulPortfolioData') || '{}'); } catch(e) {}
const data = { ...defaults, ...saved };
const title = document.getElementById('hero-title');
if (title && data.heroTitle) {
  const parts = data.heroTitle.split(' ');
  const split = Math.max(1, Math.ceil(parts.length / 2));
  title.innerHTML = `${parts.slice(0, split).join(' ')}<br><span class="gradient-text">${parts.slice(split).join(' ')}</span>`;
}
const lead = document.getElementById('hero-lead');
if (lead && data.heroLead) lead.textContent = data.heroLead;
const contactMessage = document.getElementById('contact-message');
if (contactMessage && data.contactMessage) contactMessage.textContent = data.contactMessage;
const emailLink = document.getElementById('email-link');
if (emailLink && data.contactEmail) emailLink.href = `mailto:${data.contactEmail}`;
const social = document.getElementById('social-links');
if (social) {
  const entries = [['Facebook', data.facebook], ['Instagram', data.instagram], ['YouTube', data.youtube]];
  social.innerHTML = entries.filter(([label, url]) => url && url.trim()).map(([label, url]) =>
    `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
  ).join('');
}
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
  });
  document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = '☰';
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
