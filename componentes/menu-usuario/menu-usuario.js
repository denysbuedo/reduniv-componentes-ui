/* Comportamiento común. En producción, conectar las acciones al enrutador y al servicio de identidad. */
function initRedunivUserMenu(root) {
  const trigger = root.querySelector('.rd-user-trigger');
  const panel = root.querySelector('.rd-user-panel');
  const isOpen = () => trigger.getAttribute('aria-expanded') === 'true';
  function setOpen(open, restoreFocus = false) {
    trigger.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    if (restoreFocus) trigger.focus();
  }
  trigger.addEventListener('click', () => setOpen(!isOpen()));
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isOpen()) {
      event.preventDefault();
      setOpen(false, true);
    }
  });
  // Tab recorre las opciones como controles nativos; no se emplea role="menu".
  root.addEventListener('focusout', event => {
    if (event.relatedTarget && !root.contains(event.relatedTarget)) setOpen(false);
  });
  document.addEventListener('click', event => {
    if (isOpen() && !root.contains(event.target)) setOpen(false);
  });
  panel.addEventListener('click', event => {
    const option = event.target.closest('[data-rd-action]');
    if (!option || !panel.contains(option)) return;
    setOpen(false, true);
    root.dispatchEvent(new CustomEvent('reduniv:user-action', {
      bubbles: true,
      detail: {action: option.dataset.rdAction}
    }));
  });
}
document.querySelectorAll('.rd-user-menu').forEach(initRedunivUserMenu);
