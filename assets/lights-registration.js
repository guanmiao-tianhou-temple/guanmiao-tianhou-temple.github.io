(() => {
  const registrationPaused = true;
  const registrationUrl = 'https://script.google.com/macros/s/AKfycbzZkWeKzMbkmIM6-exVFuNOTbvL2tPoBotxyXGN4F-YmrqIbvrRMgHOVFJrmUcZ87Uw/exec';
  const panels = document.querySelectorAll('[data-light-registration]');

  function updateRegistration() {
    const open = !registrationPaused;
    panels.forEach(panel => {
      const message = panel.querySelector('[data-registration-status]');
      const link = panel.querySelector('[data-registration-link]');
      message.textContent = open
        ? '線上點燈已開放登記。送出後請等候廟方確認名額，再依通知繳費。'
        : '線上點燈系統調整中，暫停受理新登記，預計延至 2026 年 12 月 2 日開放。';
      link.hidden = !open;
      if (open) link.href = registrationUrl;
    });
  }

  updateRegistration();
  document.addEventListener('visibilitychange', updateRegistration);
})();
