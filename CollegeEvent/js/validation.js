/* =============================================================
   TechNova 2026 — Form Validation
   Handles: register.html (registration form) and
            contact.html (contact form)
   Vanilla JS, no dependencies.
   ============================================================= */

(function () {
  'use strict';

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE_RE = /^[6-9]\d{9}$/;              /* 10-digit Indian mobile */
  const ROLL_RE = /^[A-Za-z0-9\/\-]{4,15}$/;    /* alphanumeric roll no. */
  const NAME_RE = /^[A-Za-z\s.'-]{3,60}$/;

  /* -----------------------------------------------------------
     GENERIC HELPERS
     ----------------------------------------------------------- */
  function showError(group, message) {
    if (!group) return;
    group.classList.add('error');
    const msg = group.querySelector('.error-msg');
    if (msg) msg.textContent = message;
  }

  function clearError(group) {
    if (!group) return;
    group.classList.remove('error');
    const msg = group.querySelector('.error-msg');
    if (msg) msg.textContent = '';
  }

  function fieldGroup(field) {
    return field ? field.closest('.form-group') : null;
  }

  function validateRequired(field, message) {
    const group = fieldGroup(field);
    const value = (field.value || '').trim();
    if (!value) {
      showError(group, message || 'This field is required.');
      return false;
    }
    clearError(group);
    return true;
  }

  function validatePattern(field, pattern, message) {
    const group = fieldGroup(field);
    const value = (field.value || '').trim();
    if (!value || !pattern.test(value)) {
      showError(group, message);
      return false;
    }
    clearError(group);
    return true;
  }

  function validateRadioOrCheckboxGroup(container, message) {
    if (!container) return true;
    const inputs = container.querySelectorAll('input');
    const checked = [...inputs].some((i) => i.checked);
    const group = container.closest('.form-group');
    if (!checked) {
      showError(group, message);
      return false;
    }
    clearError(group);
    return true;
  }

  function validateSelect(field, message) {
    const group = fieldGroup(field);
    if (!field.value) {
      showError(group, message || 'Please select an option.');
      return false;
    }
    clearError(group);
    return true;
  }

  function validateCheckbox(field, message) {
    const group = fieldGroup(field);
    if (!field.checked) {
      showError(group, message || 'You must accept to continue.');
      return false;
    }
    clearError(group);
    return true;
  }

  /* -----------------------------------------------------------
     LIVE VALIDATION — attach blur listeners to a field
     ----------------------------------------------------------- */
  function attachLiveValidation(field, validatorFn) {
    if (!field) return;
    field.addEventListener('blur', validatorFn);
    field.addEventListener('input', () => {
      const group = fieldGroup(field);
      if (group && group.classList.contains('error')) validatorFn();
    });
  }

  /* -----------------------------------------------------------
     REGISTRATION FORM
     ----------------------------------------------------------- */
  function initRegistrationForm() {
    const form = document.getElementById('registrationForm');
    if (!form) return;

    const name = form.querySelector('#regName');
    const roll = form.querySelector('#regRoll');
    const email = form.querySelector('#regEmail');
    const phone = form.querySelector('#regPhone');
    const college = form.querySelector('#regCollege');
    const department = form.querySelector('#regDepartment');
    const year = form.querySelector('#regYear');
    const genderGroup = form.querySelector('#regGenderGroup');
    const eventSelect = form.querySelector('#regEvent');
    const paymentGroup = form.querySelector('#regPaymentGroup');
    const terms = form.querySelector('#regTerms');

    attachLiveValidation(name, () => validatePattern(name, NAME_RE, 'Enter a valid full name (min. 3 letters).'));
    attachLiveValidation(roll, () => validatePattern(roll, ROLL_RE, 'Enter a valid roll number.'));
    attachLiveValidation(email, () => validatePattern(email, EMAIL_RE, 'Enter a valid email address.'));
    attachLiveValidation(phone, () => validatePattern(phone, PHONE_RE, 'Enter a valid 10-digit mobile number.'));
    attachLiveValidation(college, () => validateRequired(college, 'College name is required.'));
    attachLiveValidation(department, () => validateRequired(department, 'Department is required.'));
    attachLiveValidation(year, () => validateSelect(year, 'Please select your year of study.'));
    attachLiveValidation(eventSelect, () => validateSelect(eventSelect, 'Please select an event.'));

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const checks = [
        validatePattern(name, NAME_RE, 'Enter a valid full name (min. 3 letters).'),
        validatePattern(roll, ROLL_RE, 'Enter a valid roll number.'),
        validatePattern(email, EMAIL_RE, 'Enter a valid email address.'),
        validatePattern(phone, PHONE_RE, 'Enter a valid 10-digit mobile number.'),
        validateRequired(college, 'College name is required.'),
        validateRequired(department, 'Department is required.'),
        validateSelect(year, 'Please select your year of study.'),
        validateRadioOrCheckboxGroup(genderGroup, 'Please select your gender.'),
        validateSelect(eventSelect, 'Please select an event.'),
        validateRadioOrCheckboxGroup(paymentGroup, 'Please select a payment mode.'),
        validateCheckbox(terms, 'You must accept the terms & conditions.')
      ];

      const isValid = checks.every(Boolean);

      if (!isValid) {
        const firstError = form.querySelector('.form-group.error');
        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      showSuccessPopup(
        'Registration Successful!',
        `Thank you, ${name.value.trim()}. A confirmation has been sent to ${email.value.trim()}.`
      );
      form.reset();
    });
  }

  /* -----------------------------------------------------------
     CONTACT FORM
     ----------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const name = form.querySelector('#contactName');
    const email = form.querySelector('#contactEmail');
    const subject = form.querySelector('#contactSubject');
    const message = form.querySelector('#contactMessage');

    attachLiveValidation(name, () => validatePattern(name, NAME_RE, 'Enter a valid name.'));
    attachLiveValidation(email, () => validatePattern(email, EMAIL_RE, 'Enter a valid email address.'));
    attachLiveValidation(subject, () => validateRequired(subject, 'Subject is required.'));
    attachLiveValidation(message, () => validateRequired(message, 'Message cannot be empty.'));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const checks = [
        validatePattern(name, NAME_RE, 'Enter a valid name.'),
        validatePattern(email, EMAIL_RE, 'Enter a valid email address.'),
        validateRequired(subject, 'Subject is required.'),
        validateRequired(message, 'Message cannot be empty.')
      ];
      const isValid = checks.every(Boolean);
      if (!isValid) return;

      showSuccessPopup('Message Sent!', 'Thanks for reaching out — the TechNova team will reply within 48 hours.');
      form.reset();
    });
  }

  /* -----------------------------------------------------------
     SUCCESS POPUP (shared)
     ----------------------------------------------------------- */
  function showSuccessPopup(title, text) {
    const popup = document.querySelector('.success-popup');
    if (!popup) { window.alert(`${title}\n${text}`); return; }

    const titleEl = popup.querySelector('.success-title');
    const textEl = popup.querySelector('.success-text');
    if (titleEl) titleEl.textContent = title;
    if (textEl) textEl.textContent = text;

    popup.classList.add('open');

    const closeBtn = popup.querySelector('.success-close');
    const closePopup = () => popup.classList.remove('open');
    if (closeBtn) closeBtn.addEventListener('click', closePopup, { once: true });
    popup.addEventListener('click', (e) => { if (e.target === popup) closePopup(); }, { once: true });
  }

  /* -----------------------------------------------------------
     INIT
     ----------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initRegistrationForm();
    initContactForm();
  });
})();
