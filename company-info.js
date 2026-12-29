document.querySelectorAll('.company-name-wrap').forEach(root => {
  const trigger = root.querySelector('.company-trigger');
  const panel = root.querySelector('.company-popover');
  const card = root.closest('.experience-card, .campaign-card');
  let pinned = false;
  let suppressFocus = false;
  const show = () => {
    panel.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    card.classList.add('company-info-open');
  };
  const hide = () => {
    panel.hidden = true;
    pinned = false;
    trigger.setAttribute('aria-expanded', 'false');
    card.classList.remove('company-info-open');
  };
  root.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') show();
  });
  root.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !pinned && !root.contains(document.activeElement)) hide();
  });
  root.addEventListener('focusin', () => {
    if (!suppressFocus) show();
  });
  root.addEventListener('focusout', event => {
    if (!root.contains(event.relatedTarget)) hide();
  });
  trigger.addEventListener('click', () => {
    if (pinned) hide();
    else { pinned = true; show(); }
  });
  document.addEventListener('click', event => {
    if (!root.contains(event.target)) hide();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || panel.hidden) return;
    const returnFocus = root.contains(document.activeElement);
    hide();
    if (returnFocus) {
      suppressFocus = true;
      trigger.focus({ preventScroll: true });
      suppressFocus = false;
    }
  });
});
