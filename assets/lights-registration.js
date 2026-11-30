(() => {
  const registrationOpensAt = Date.parse('2026-11-30T00:00:00+08:00');
  const registrationUrl = 'https://script.google.com/macros/s/AKfycbzZkWeKzMbkmIM6-exVFuNOTbvL2tPoBotxyXGN4F-YmrqIbvrRMgHOVFJrmUcZ87Uw/exec';
  const panels = document.querySelectorAll('[data-light-registration]');

  function updateRegistration() {
    const open = Date.now() >= registrationOpensAt;
    panels.forEach(panel => {
      const message = panel.querySelector('[data-registration-status]');
      const link = panel.querySelector('[data-registration-link]');
      message.textContent = open
        ? '線上點燈已開放登記。送出後請等候廟方確認名額，再依通知繳費。'
        : '線上點燈將於 2026 年 11 月 30 日凌晨 0 時（台灣時間）開放登記。';
      link.hidden = !open;
      if (open) link.href = registrationUrl;
    });
  }

  updateRegistration();
  const delayUntilOpening = registrationOpensAt - Date.now();
  if (delayUntilOpening > 0 && delayUntilOpening <= 2147483647) {
    window.setTimeout(updateRegistration, delayUntilOpening);
  }
  document.addEventListener('visibilitychange', updateRegistration);
})();
