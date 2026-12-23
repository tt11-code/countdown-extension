(function () {
  'use strict';

  if (window.location.pathname !== '/' || document.getElementById('countdown-extension-dashboard')) return;

  let dashboard = null;
  let observer = null;
  let data = null;
  let layout = '';

  function node(tag, className, value) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = value;
    return element;
  }

  // The logo is an image, SVG or doodle depending on the day, so find it as the visible block above the search form.
  function findLogoBlock() {
    const field = document.querySelector('input[name="q"], textarea[name="q"]');
    for (let branch = field && field.closest('form'); branch && branch !== document.body; branch = branch.parentElement) {
      let sibling = branch.previousElementSibling;
      while (sibling && !sibling.offsetHeight) sibling = sibling.previousElementSibling;
      if (sibling) return sibling;
    }
    return null;
  }

  function render() {
    if (!dashboard || !data) return;
    const rows = CountdownLogic.countdownRows(data, new Date(), CountdownInspirations);
    const nextLayout = JSON.stringify(rows.map((row) => [row.title, row.support, row.inspiration]));
    if (nextLayout !== layout) {
      layout = nextLayout;
      dashboard.replaceChildren(...rows.map((row) => {
        const item = document.createElement('article');
        item.className = 'countdown-extension-item';
        item.append(node('p', 'countdown-extension-value', ''));
        if (row.title) item.append(node('p', 'countdown-extension-title', row.title));
        if (row.support) item.append(node('p', 'countdown-extension-support', row.support));
        if (row.inspiration) {
          const link = node('a', 'countdown-extension-inspiration', row.inspiration.text);
          link.href = row.inspiration.url;
          item.append(link);
        }
        return item;
      }));
      if (rows.length) {
        const manage = node('button', 'countdown-extension-manage', 'Manage countdowns');
        manage.type = 'button';
        manage.addEventListener('click', () => chrome.runtime.sendMessage({ type: 'openSettings' }));
        dashboard.append(manage);
      }
    }
    dashboard.querySelectorAll('.countdown-extension-value').forEach((element, index) => {
      element.textContent = rows[index].value;
    });
  }

  function load() {
    CountdownStorage.get().then((stored) => {
      data = stored;
      render();
      window.setInterval(render, 1000);
    }).catch(() => {});
  }

  function attach() {
    if (dashboard) return true;
    const logoBlock = findLogoBlock();
    if (!logoBlock) return false;
    dashboard = document.createElement('section');
    dashboard.id = 'countdown-extension-dashboard';
    dashboard.setAttribute('aria-label', 'Countdowns');
    logoBlock.before(dashboard);
    load();
    return true;
  }

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'local' || !changes[CountdownStorage.STORAGE_KEY]) return;
    data = CountdownStorage.normalize(changes[CountdownStorage.STORAGE_KEY].newValue);
    render();
  });

  if (!attach()) {
    observer = new MutationObserver(() => {
      if (attach()) {
        observer.disconnect();
        observer = null;
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    window.setTimeout(() => {
      if (observer) observer.disconnect();
      observer = null;
    }, 15000);
  }
}());
