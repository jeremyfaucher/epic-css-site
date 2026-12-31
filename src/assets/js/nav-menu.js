document.querySelectorAll('[data-nav-menu]').forEach(menu => {
  const summary = menu.querySelector('summary');
  if (!summary) return;

  document.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });

  menu.addEventListener('focusout', event => {
    if (menu.open && event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });

  // Capture runs before the mobile panel's Escape handler, so Escape closes the submenu first.
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.open) return;
    event.stopPropagation();
    const hadFocus = menu.contains(document.activeElement);
    menu.open = false;
    if (hadFocus) summary.focus();
  }, true);
});
