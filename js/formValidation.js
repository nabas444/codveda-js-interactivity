/**
 * Wholesale & events request form
 * - Real-time feedback on input/blur, never on first paint
 * - Regex-based email check, empty-field checks, minimum length on message
 * - Submit stays disabled until every field is valid
 * - On successful submit, a success message replaces the form (no page reload)
 */
function initFormValidation() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const successMessage = document.querySelector('[data-form-success]');

  const nameField = form.querySelector('#name');
  const emailField = form.querySelector('#email');
  const messageField = form.querySelector('#message');
  const agreeField = form.querySelector('#agree');
  const submitBtn = form.querySelector('[data-submit-btn]');

  const MESSAGE_MIN_LENGTH = 10;
  // UX validation only, not a security boundary — the real check
  // belongs server-side in a production system.
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validators = {
    name: (field) => {
      const value = field.value.trim();
      if (value.length === 0) return 'Please enter your name.';
      if (value.length < 2) return 'Name must be at least 2 characters.';
      return '';
    },
    email: (field) => {
      const value = field.value.trim();
      if (value.length === 0) return 'Please enter your email address.';
      if (!emailPattern.test(value)) return 'Enter a valid email address.';
      return '';
    },
    message: (field) => {
      const value = field.value.trim();
      if (value.length === 0) return 'Let us know what you need.';
      if (value.length < MESSAGE_MIN_LENGTH) {
        return `A few more details, please — at least ${MESSAGE_MIN_LENGTH} characters.`;
      }
      return '';
    },
    agree: (field) => {
      if (!field.checked) return 'Please confirm before sending.';
      return '';
    },
  };

  // Tracks which fields have been interacted with, so errors never show
  // before the user has touched a field.
  const touched = { name: false, email: false, message: false, agree: false };

  function fieldWrapper(field) {
    return field.closest('.form-field');
  }

  function errorEl(field) {
    return fieldWrapper(field).querySelector('.field-error');
  }

  function validateField(key, field) {
    const message = validators[key](field);
    const wrapper = fieldWrapper(field);
    const errorNode = errorEl(field);

    if (!touched[key]) {
      // Don't show any state before the field has been touched.
      wrapper.classList.remove('invalid', 'valid');
      errorNode.textContent = '';
      return message === '';
    }

    if (message) {
      wrapper.classList.add('invalid');
      wrapper.classList.remove('valid');
      errorNode.textContent = message;
    } else {
      wrapper.classList.remove('invalid');
      wrapper.classList.add('valid');
      errorNode.textContent = '';
    }

    return message === '';
  }

  function validateAll({ markTouched } = { markTouched: false }) {
    if (markTouched) {
      Object.keys(touched).forEach((key) => {
        touched[key] = true;
      });
    }

    const nameValid = validateField('name', nameField);
    const emailValid = validateField('email', emailField);
    const messageValid = validateField('message', messageField);
    const agreeValid = validateField('agree', agreeField);

    const allValid = nameValid && emailValid && messageValid && agreeValid;
    submitBtn.disabled = !allValid;
    return allValid;
  }

  function attachLiveValidation(key, field, eventName) {
    field.addEventListener(eventName, () => {
      touched[key] = true;
      validateAll();
    });
  }

  attachLiveValidation('name', nameField, 'input');
  attachLiveValidation('name', nameField, 'blur');
  attachLiveValidation('email', emailField, 'input');
  attachLiveValidation('email', emailField, 'blur');
  attachLiveValidation('message', messageField, 'input');
  attachLiveValidation('message', messageField, 'blur');
  attachLiveValidation('agree', agreeField, 'change');

  // Keep the submit button in the correct disabled state on load.
  submitBtn.disabled = true;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const isValid = validateAll({ markTouched: true });
    if (!isValid) return;

    form.classList.add('hidden');
    successMessage.classList.add('visible');
    successMessage.focus();
  });
}

window.initFormValidation = initFormValidation;
