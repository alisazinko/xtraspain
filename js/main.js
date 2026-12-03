// XtraSpain — Main JS

// Mobile nav toggle
const hamburger = document.querySelector('.nav__hamburger');
const navLinks  = document.querySelector('.nav__links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

// Active nav link
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav__links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPath || (currentPath === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// Nav shadow on scroll
const nav = document.querySelector('.nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 10
      ? '0 1px 20px rgba(0,0,0,0.07)'
      : 'none';
  }, { passive: true });
}

// Guide email form
window.GuideForm = {
  submit: function(e, formEl) {
    e.preventDefault();
    var email = formEl.querySelector('input[type="email"]').value.trim();
    if (!email || !email.includes('@')) return;
    var key = 'kit_a8aec958eb8abbe64ea7f725c5d40161';
    var h = { 'Content-Type': 'application/json', 'X-Kit-Api-Key': key };
    fetch('https://api.kit.com/v4/subscribers', { method: 'POST', headers: h, body: JSON.stringify({ email_address: email, state: 'active' }) })
      .then(function() {
        fetch('https://api.kit.com/v4/tags/26821897/subscribers', { method: 'POST', headers: h, body: JSON.stringify({ email_address: email }) });
      });
    window.open('https://xtraspain.kit.com/2abadd9468', '_blank');
    formEl.querySelector('.guide-form__success').style.display = 'block';
  }
};
