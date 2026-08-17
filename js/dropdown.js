/**
 * Dropdown component — the nav's Account menu.
 * - Click the toggle button to open/close the menu (classList.toggle)
 * - Closes when clicking anywhere outside the dropdown
 * - Keyboard accessible: Enter/Space toggles, Escape closes
 */
function initDropdown() {
  const dropdown = document.querySelector('[data-dropdown]');
  if (!dropdown) return;

  const toggleBtn = dropdown.querySelector('[data-dropdown-toggle]');
  const menu = dropdown.querySelector('[data-dropdown-menu]');

  function openDropdown() {
    dropdown.classList.add('open');
    toggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDropdown() {
    dropdown.classList.remove('open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  }

  function isOpen() {
    return dropdown.classList.contains('open');
  }

  toggleBtn.addEventListener('click', () => {
    if (isOpen()) {
      closeDropdown();
    } else {
      openDropdown();
    }
  });

  // Enter / Space also toggle (native <button> already fires 'click' for
  // both, but we guard explicitly in case the toggle element changes)
  toggleBtn.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (isOpen()) {
        closeDropdown();
      } else {
        openDropdown();
      }
    }
  });

  // Close on outside click
  document.addEventListener('click', (event) => {
    const clickedInside =
      menu.contains(event.target) || toggleBtn.contains(event.target);
    if (!clickedInside && isOpen()) {
      closeDropdown();
    }
  });

  // Close on Escape, from anywhere in the dropdown
  dropdown.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      closeDropdown();
      toggleBtn.focus();
    }
  });
}

// Exposed globally so main.js can call it once the DOM is ready.
window.initDropdown = initDropdown;
