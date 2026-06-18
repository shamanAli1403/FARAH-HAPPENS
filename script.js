const WHATSAPP_NUMBER = '966533848552';

function buildOrderMessage({ name, phone, email, date, pkg, price, details }) {
  const lines = [
    'Hello FARAH HAPPENS! I would like to book a birthday decoration.',
    '',
    `*Name:* ${name || '—'}`,
    `*Phone:* ${phone || '—'}`,
  ];

  if (email) lines.push(`*Email:* ${email}`);
  if (date) lines.push(`*Event Date:* ${date}`);
  if (pkg) {
    const priceText = price ? ` ($${price})` : '';
    lines.push(`*Package:* ${pkg}${priceText}`);
  }
  if (details) {
    lines.push('');
    lines.push(`*Theme & Details:*`);
    lines.push(details);
  }

  lines.push('');
  lines.push('Sent from farahhappens.com');
  return lines.join('\n');
}

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.location.href = url;
}

function getPackagePrice(pkg) {
  const prices = { Spark: '149', Glow: '299', Dream: '499', Royal: '799' };
  return prices[pkg] || '';
}

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const bookingForm = document.getElementById('booking-form');

  navToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  document.querySelectorAll('[data-order-package]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pkg = btn.getAttribute('data-order-package');
      const price = btn.getAttribute('data-order-price');
      const message = buildOrderMessage({ pkg, price });
      openWhatsApp(message);
    });
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(bookingForm);
    const pkg = formData.get('package');
    const message = buildOrderMessage({
      name: formData.get('name'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      date: formData.get('date'),
      pkg,
      price: getPackagePrice(pkg),
      details: formData.get('details'),
    });
    openWhatsApp(message);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.package-card, .gallery-item, .step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});
