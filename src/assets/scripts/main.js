/**
 * Import dependencies from node_modules
 * see commented examples below
 */

// import 'some-node-module';
// import SomeModule from 'some-node-module';

/**
 * Write any other JavaScript below
 */

import 'bootstrap';

/**
 * Header menu: hidden while the footer reaches the top of the viewport.
 * The inert attribute takes the menu out of the focus order and the
 * accessibility tree; the header component hides it visually.
 */
const footer = document.querySelector('.js-footer');
const headerMenu = document.querySelectorAll('.js-header-menu');

if (footer && headerMenu.length > 0) {
  const observer = new IntersectionObserver(([entry]) => {
    headerMenu.forEach((part) => {
      part.inert = entry.isIntersecting;
    });
  }, { rootMargin: '0px 0px -99% 0px' });

  observer.observe(footer);
}





/**
 * Newsletter form: Bootstrap validation styles and submission to Netlify
 * Forms without leaving the page.
 *
 * The form has novalidate, so the browser does not show its own messages;
 * the checks are still the HTML ones (required, type="email"), read with
 * checkValidity(). Each field shows its error only after a submit attempt,
 * and updates as soon as it is corrected.
 */
const newsletter = document.querySelector('.js-newsletter');

if (newsletter) {
  const fields = newsletter.querySelectorAll('[data-error]');
  const status = newsletter.querySelector('.js-newsletter-status');

  // Marks a field as valid or invalid. The error message is linked with
  // aria-describedby only while it is visible, so screen readers do not
  // announce it on a correct field.
  const check = (field) => {
    const valid = field.checkValidity();

    field.classList.toggle('is-invalid', !valid);
    field.setAttribute('aria-invalid', String(!valid));

    if (valid) {
      field.removeAttribute('aria-describedby');
    } else {
      field.setAttribute('aria-describedby', field.dataset.error);
    }

    return valid;
  };

  fields.forEach((field) => {
    field.addEventListener('input', () => {
      if (field.classList.contains('is-invalid')) {
        check(field);
      }
    });
  });

  newsletter.addEventListener('submit', async (event) => {
    event.preventDefault();

    const results = [...fields].map(check);

    if (results.includes(false)) {
      newsletter.querySelector('.is-invalid').focus();
      return;
    }

    status.textContent = 'Sending…';

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(newsletter)).toString(),
      });

      if (!response.ok) {
        throw new Error(response.statusText);
      }

      newsletter.reset();
      fields.forEach((field) => field.removeAttribute('aria-invalid'));
      status.textContent = 'Thanks, you are subscribed. Look out for our first email.';
    } catch {
      status.textContent = 'Your subscription could not be sent. Please try again.';
    }
  });
}
