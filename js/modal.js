/**
 * Roast Club modal — one dialog, opened from two different moments on
 * the page (the hero CTA and the limited-drop banner), each with its
 * own reason for wanting it. Every [data-modal-open] element on the
 * page opens the same dialog.
 * - Closed by the close icon, backdrop click, or Escape
 * - Focus moves into the modal on open and returns to whichever
 *   trigger opened it, on close
 * - Background scroll is blocked while the modal is open
 */
function initModal() {
  const backdrop = document.querySelector('[data-modal-backdrop]');
  if (!backdrop) return;

  const modal = backdrop.querySelector('[data-modal]');
  const openBtns = document.querySelectorAll('[data-modal-open]');
  const closeBtn = backdrop.querySelector('[data-modal-close]');

  let lastFocusedElement = null;

  function getFocusableElements() {
    return Array.from(
      modal.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function openModal(triggerEl) {
    lastFocusedElement = triggerEl || document.activeElement;
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';

    const focusable = getFocusableElements();
    if (focusable.length) {
      focusable[0].focus();
    } else {
      modal.setAttribute('tabindex', '-1');
      modal.focus();
    }
  }

  function closeModal() {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  function isOpen() {
    return backdrop.classList.contains('open');
  }

  openBtns.forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn));
  });

  closeBtn.addEventListener('click', closeModal);

  // Close on backdrop click (but not when the click originates inside the modal)
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) {
      closeModal();
    }
  });

  // Escape closes; Tab traps focus inside the modal while open
  document.addEventListener('keydown', (event) => {
    if (!isOpen()) return;

    if (event.key === 'Escape') {
      closeModal();
      return;
    }

    if (event.key === 'Tab') {
      const focusable = getFocusableElements();
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

window.initModal = initModal;
