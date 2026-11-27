(function () {
  const map = {
    importContract: 'import.html',
    select: 'analysis.html',
    risk: 'risk.html',
    add: 'detail.html',
    detail: 'detail.html',
    report: 'report.html',
    openAlert: 'detail.html',
    openExpired: 'wallet.html',
    portfolio: 'portfolio.html',
  };
  const toast = (message) => {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 1800);
  };
  document.querySelectorAll('[data-tap]').forEach((node) => {
    node.addEventListener('click', (event) => {
      const handler = node.getAttribute('data-tap');
      if (map[handler]) {
        event.preventDefault();
        location.href = map[handler];
        return;
      }
      if (handler === 'copy') {
        event.preventDefault();
        const text = document.querySelector('.body').innerText;
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast('报告文本已复制'), () => toast('复制失败，可长按选择文字'));
        else toast('当前浏览器不支持自动复制，可长按选择文字');
        return;
      }
      event.preventDefault();
      toast('静态网页演示仅保留主流程；此操作请在小程序或完整预览中体验');
    });
  });
})();
