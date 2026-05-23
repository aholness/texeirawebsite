// Sticky header shadow on scroll
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
});

// Mobile hamburger menu
const hamburger = document.getElementById('hamburger');
const mainNav = document.getElementById('main-nav');

hamburger.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close nav on link click
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    // Close all
    document.querySelectorAll('.faq-question').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.closest('.faq-item').querySelector('.faq-answer').classList.remove('open');
    });

    // Open clicked if it was closed
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      answer.classList.add('open');
    }
  });
});

// EmailJS Configuration
// Replace these placeholders with your actual keys from the EmailJS Dashboard: https://dashboard.emailjs.com/
const EMAILJS_PUBLIC_KEY = "0r09gBK3FDznlmAiZ";     // Found in: Account > API Keys > Public Key
const EMAILJS_SERVICE_ID = "service_6bprjpu";     // Found in: Email Services > Service ID
const EMAILJS_TEMPLATE_ID = "template_tkh2wf5";   // Found in: Email Templates > Template ID

// Initialize EmailJS SDK if public key is configured
const isSDKLoaded = typeof emailjs !== 'undefined';
const isPublicKeyConfigured = EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY' && EMAILJS_PUBLIC_KEY.trim() !== '';

if (isSDKLoaded && isPublicKeyConfigured) {
  emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY,
  });
}

// Contact form submission
const form = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success');

form.addEventListener('submit', e => {
  e.preventDefault();

  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const email = form.email.value.trim();

  if (!name || !phone || !email) {
    alert('Please fill in all required fields.');
    return;
  }

  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending...';

  // Check if EmailJS is fully configured
  const isEmailJSConfigured = isSDKLoaded && 
                              isPublicKeyConfigured && 
                              EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' && EMAILJS_SERVICE_ID.trim() !== '' &&
                              EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' && EMAILJS_TEMPLATE_ID.trim() !== '';

  if (isEmailJSConfigured) {
    // Send the real email using EmailJS SDK
    // This automatically grabs the form input names (name, phone, email, service, message) as template variables
    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
      .then(() => {
        form.reset();
        btn.disabled = false;
        btn.textContent = 'Send My Request';
        successMsg.style.display = 'flex';
        setTimeout(() => { successMsg.style.display = 'none'; }, 6000);
      })
      .catch((error) => {
        console.error('EmailJS Error:', error);
        alert('Oops! Something went wrong while sending your request. Please try calling us instead at (718) 822-2201.');
        btn.disabled = false;
        btn.textContent = 'Send My Request';
      });
  } else {
    // Fallback: Simulate submission (Demo Mode)
    console.warn('EmailJS is not configured. Running form submission in Demo Mode.');
    setTimeout(() => {
      form.reset();
      btn.disabled = false;
      btn.textContent = 'Send My Request';
      successMsg.style.display = 'flex';
      setTimeout(() => { successMsg.style.display = 'none'; }, 6000);
    }, 1000);
  }
});

// Smooth scroll for anchor links (fallback for older browsers)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// Animate elements into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .testimonial-card, .area-item, .why-list li').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
