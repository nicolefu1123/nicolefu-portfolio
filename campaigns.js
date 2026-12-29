(() => {
  const campaigns = {
    blackwing: {
      title: 'Blackwing Pearl — Creative Campaign',
      embed: 'https://www.canva.com/design/DAHfFCT8tNk/HEJJ6irDiDEygJeWnoUFOQ/view?embed'
    },
    jbl: {
      title: 'JBL Live — Creative Campaign',
      embed: 'https://www.canva.com/design/DAHfFEGaZT8/IR8KhKVB6zqXjYfv7Da-6A/view?embed'
    }
  };
  const dialog = document.querySelector('#campaign-reader');
  const stage = document.querySelector('#reader-stage');
  const title = document.querySelector('#reader-title');
  const close = document.querySelector('.reader-close');
  let opener;
  document.querySelectorAll('[data-campaign]').forEach(button => {
    button.addEventListener('click', () => {
      const campaign = campaigns[button.dataset.campaign];
      if (!campaign) return;
      opener = button;
      title.textContent = campaign.title;
      const frame = document.createElement('iframe');
      frame.src = campaign.embed;
      frame.title = campaign.title + ' — 13-slide presentation';
      frame.allow = 'fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      stage.replaceChildren(frame);
      dialog.showModal();
      document.body.classList.add('campaign-reading');
      close.focus();
    });
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    stage.replaceChildren();
    document.body.classList.remove('campaign-reading');
    opener?.focus({preventScroll:true});
  });
})();
