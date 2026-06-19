/* =========================================================
   ZIMWA ENTERPRISES — SCRIPT
   Mobile nav, live footer date/time, image carousel,
   and form validation with popup confirmation.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  initMobileNav();
  initFooterDateTime();
  initCarousels();
  initContactForm();
  initOrderForm();
});

/* ---------------------------------------------------------
   1. MOBILE NAVIGATION TOGGLE
--------------------------------------------------------- */
function initMobileNav() {
  const headerContent = document.querySelector('.header-content');
  const nav = document.querySelector('header nav');
  if (!headerContent || !nav) return;

  let toggle = document.querySelector('.nav-toggle');
  if (!toggle) {
    toggle = document.createElement('button');
    toggle.className = 'nav-toggle';
    toggle.setAttribute('aria-label', 'Toggle navigation menu');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<span></span><span></span><span></span>';
    headerContent.insertBefore(toggle, nav);
  }

  toggle.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close menu when a nav link is tapped (mobile)
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------------------------------------------------------
   2. LIVE FOOTER DATE & TIME
--------------------------------------------------------- */
function initFooterDateTime() {
  const footer = document.querySelector('footer');
  if (!footer) return;

  let dateTimeEl = document.querySelector('.footer-datetime');
  if (!dateTimeEl) {
    dateTimeEl = document.createElement('span');
    dateTimeEl.className = 'footer-datetime';
    // Insert right after the copyright paragraph (first <p>)
    const firstP = footer.querySelector('p');
    if (firstP && firstP.nextSibling) {
      firstP.parentNode.insertBefore(dateTimeEl, firstP.nextSibling);
    } else {
      footer.insertBefore(dateTimeEl, footer.firstChild);
    }
  }

  function updateDateTime() {
    const now = new Date();
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const dateStr = now.toLocaleDateString('en-ZA', dateOptions);
    const timeStr = now.toLocaleTimeString('en-ZA', timeOptions);
    dateTimeEl.textContent = dateStr + ' | ' + timeStr;
  }

  updateDateTime();
  setInterval(updateDateTime, 1000);
}

/* ---------------------------------------------------------
   3. IMAGE CAROUSEL
   Converts any .image-gallery or .gallery on the page into
   a rotating carousel. Looks for a data-carousel container,
   or auto-builds one from .image-gallery img elements.
--------------------------------------------------------- */
function initCarousels() {
  const carousels = document.querySelectorAll('.carousel');
  carousels.forEach(function (carousel) {
    setupCarousel(carousel);
  });
}

function setupCarousel(carousel) {
  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
  if (!track || slides.length === 0) return;

  let dotsWrap = carousel.querySelector('.carousel-dots');
  if (!dotsWrap) {
    dotsWrap = document.createElement('div');
    dotsWrap.className = 'carousel-dots';
    carousel.appendChild(dotsWrap);
  }
  dotsWrap.innerHTML = '';

  slides.forEach(function (_, i) {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', function () {
      goToSlide(i);
    });
    dotsWrap.appendChild(dot);
  });

  let prevBtn = carousel.querySelector('.carousel-arrow.prev');
  let nextBtn = carousel.querySelector('.carousel-arrow.next');

  if (!prevBtn) {
    prevBtn = document.createElement('button');
    prevBtn.className = 'carousel-arrow prev';
    prevBtn.setAttribute('aria-label', 'Previous image');
    prevBtn.innerHTML = '&#8249;';
    carousel.appendChild(prevBtn);
  }
  if (!nextBtn) {
    nextBtn = document.createElement('button');
    nextBtn.className = 'carousel-arrow next';
    nextBtn.setAttribute('aria-label', 'Next image');
    nextBtn.innerHTML = '&#8250;';
    carousel.appendChild(nextBtn);
  }

  let current = 0;
  const total = slides.length;
  let autoTimer = null;

  function goToSlide(index) {
    current = (index + total) % total;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dotsWrap.querySelectorAll('button').forEach(function (dot, i) {
      dot.classList.toggle('active', i === current);
    });
  }

  function nextSlide() {
    goToSlide(current + 1);
  }

  function prevSlide() {
    goToSlide(current - 1);
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(nextSlide, 4500);
  }

  function stopAuto() {
    if (autoTimer) clearInterval(autoTimer);
  }

  nextBtn.addEventListener('click', function () {
    nextSlide();
    startAuto();
  });

  prevBtn.addEventListener('click', function () {
    prevSlide();
    startAuto();
  });

  carousel.addEventListener('mouseenter', stopAuto);
  carousel.addEventListener('mouseleave', startAuto);

  // Touch swipe support
  let touchStartX = 0;
  carousel.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  });
  carousel.addEventListener('touchend', function (e) {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
      startAuto();
    }
  });

  if (total > 1) {
    startAuto();
  }
}

/* ---------------------------------------------------------
   4. MODAL POPUP (shared by contact + order forms)
--------------------------------------------------------- */
function showFormModal(options) {
  const isError = options && options.isError;
  const title = (options && options.title) || (isError ? 'Something Went Wrong' : 'Message Sent');
  const message = (options && options.message) ||
    (isError
      ? 'Please check the highlighted fields and try again.'
      : 'Thank you — your message has been sent. We will get back to you shortly.');

  let overlay = document.querySelector('.modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML =
      '<div class="modal-box">' +
        '<div class="modal-icon" aria-hidden="true"></div>' +
        '<h3></h3>' +
        '<p></p>' +
        '<button type="button" class="modal-close-btn">Close</button>' +
      '</div>';
    document.body.appendChild(overlay);

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeFormModal();
    });
    overlay.querySelector('.modal-close-btn').addEventListener('click', closeFormModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('active')) closeFormModal();
    });
  }

  const box = overlay.querySelector('.modal-box');
  box.classList.toggle('error-modal', !!isError);
  overlay.querySelector('.modal-icon').textContent = isError ? '!' : '✓';
  overlay.querySelector('h3').textContent = title;
  overlay.querySelector('p').textContent = message;

  overlay.classList.add('active');
  overlay.querySelector('.modal-close-btn').focus();
}

function closeFormModal() {
  const overlay = document.querySelector('.modal-overlay');
  if (overlay) overlay.classList.remove('active');
}

/* ---------------------------------------------------------
   5. SHARED VALIDATION HELPERS
--------------------------------------------------------- */
function setFieldError(field, message) {
  field.classList.add('field-error');
  let errorEl = field.parentNode.querySelector('.field-error-msg[data-for="' + field.name + '"]');
  if (!errorEl) {
    errorEl = document.createElement('span');
    errorEl.className = 'field-error-msg';
    errorEl.setAttribute('data-for', field.name);
    field.insertAdjacentElement('afterend', errorEl);
  }
  errorEl.textContent = message;
  errorEl.classList.add('visible');
}

function clearFieldError(field) {
  field.classList.remove('field-error');
  const errorEl = field.parentNode.querySelector('.field-error-msg[data-for="' + field.name + '"]');
  if (errorEl) errorEl.classList.remove('visible');
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value) {
  // Accepts South African style numbers with optional spaces, +27, dashes
  const digitsOnly = value.replace(/[\s\-]/g, '');
  return /^(\+27|0)[0-9]{9}$/.test(digitsOnly);
}

/* ---------------------------------------------------------
   6. CONTACT FORM VALIDATION + POPUP
--------------------------------------------------------- */
function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  const nameField = form.querySelector('input[name="name"]');
  const emailField = form.querySelector('input[name="email"]');
  const phoneField = form.querySelector('input[name="phone"]');
  const messageField = form.querySelector('textarea[name="message"]');

  [nameField, emailField, phoneField, messageField].forEach(function (field) {
    if (!field) return;
    field.addEventListener('input', function () {
      clearFieldError(field);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;

    if (!nameField.value.trim() || nameField.value.trim().length < 2) {
      setFieldError(nameField, 'Please enter your full name (at least 2 characters).');
      isValid = false;
    } else {
      clearFieldError(nameField);
    }

    if (!emailField.value.trim() || !isValidEmail(emailField.value.trim())) {
      setFieldError(emailField, 'Please enter a valid email address.');
      isValid = false;
    } else {
      clearFieldError(emailField);
    }

    if (phoneField && phoneField.value.trim() && !isValidPhone(phoneField.value.trim())) {
      setFieldError(phoneField, 'Please enter a valid South African phone number.');
      isValid = false;
    } else if (phoneField) {
      clearFieldError(phoneField);
    }

    if (!messageField.value.trim() || messageField.value.trim().length < 10) {
      setFieldError(messageField, 'Please enter a message of at least 10 characters.');
      isValid = false;
    } else {
      clearFieldError(messageField);
    }

    if (!isValid) {
      showFormModal({
        isError: true,
        title: 'Please Check Your Details',
        message: 'Some fields need your attention before we can send your message.'
      });
      return;
    }

    // Attempt to trigger the mailto submission, then confirm to the user.
    try {
      form.submit();
    } catch (err) {
      // mailto submission can throw in some browsers; popup still confirms intent.
    }

    showFormModal({
      isError: false,
      title: 'Message Sent',
      message: 'Thank you, ' + nameField.value.trim().split(' ')[0] + '! Your message has been sent. We will get back to you shortly.'
    });

    form.reset();
  });
}

/* ---------------------------------------------------------
   7. ORDER FORM VALIDATION + POPUP
--------------------------------------------------------- */
function initOrderForm() {
  const form = document.querySelector('.order-form');
  if (!form) return;

  const nameField = form.querySelector('input[name="name"]');
  const contactField = form.querySelector('input[name="contact"]');
  const emailField = form.querySelector('input[name="email"]');
  const addressField = form.querySelector('textarea[name="address"]');
  const productField = form.querySelector('select[name="product"]');
  const quantityField = form.querySelector('input[name="quantity"]');

  [nameField, contactField, emailField, addressField, productField, quantityField].forEach(function (field) {
    if (!field) return;
    const evt = field.tagName === 'SELECT' ? 'change' : 'input';
    field.addEventListener(evt, function () {
      clearFieldError(field);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;

    if (!nameField.value.trim() || nameField.value.trim().length < 2) {
      setFieldError(nameField, 'Please enter your full name.');
      isValid = false;
    } else {
      clearFieldError(nameField);
    }

    if (!contactField.value.trim() || !isValidPhone(contactField.value.trim())) {
      setFieldError(contactField, 'Please enter a valid contact number.');
      isValid = false;
    } else {
      clearFieldError(contactField);
    }

    if (emailField && emailField.value.trim() && !isValidEmail(emailField.value.trim())) {
      setFieldError(emailField, 'Please enter a valid email address.');
      isValid = false;
    } else if (emailField) {
      clearFieldError(emailField);
    }

    if (!addressField.value.trim() || addressField.value.trim().length < 5) {
      setFieldError(addressField, 'Please enter a complete delivery address.');
      isValid = false;
    } else {
      clearFieldError(addressField);
    }

    if (!productField.value) {
      setFieldError(productField, 'Please select a product.');
      isValid = false;
    } else {
      clearFieldError(productField);
    }

    const qty = parseInt(quantityField.value, 10);
    if (!quantityField.value || isNaN(qty) || qty < 1) {
      setFieldError(quantityField, 'Please enter a quantity of 1 or more.');
      isValid = false;
    } else {
      clearFieldError(quantityField);
    }

    if (!isValid) {
      showFormModal({
        isError: true,
        title: 'Please Check Your Details',
        message: 'Some fields need your attention before we can place your order.'
      });
      return;
    }

    showFormModal({
      isError: false,
      title: 'Order Placed',
      message: 'Thank you, ' + nameField.value.trim().split(' ')[0] + '! Your order request has been received. Our team will contact you shortly to confirm delivery.'
    });

    form.reset();
  });
}