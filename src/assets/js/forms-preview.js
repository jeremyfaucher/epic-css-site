// Successful demo submissions stay in the preview. HTML handles validation.
for (const form of document.querySelectorAll('[data-example-preview] form')) {
  const feedback = document.createElement('p');
  feedback.className = 'm-0';
  feedback.setAttribute('role', 'status');
  form.after(feedback);

  form.addEventListener('submit', event => {
    event.preventDefault();
    feedback.textContent = 'Success: This preview passed browser validation.';
  });
  form.addEventListener('input', () => {
    feedback.textContent = '';
  });
}
