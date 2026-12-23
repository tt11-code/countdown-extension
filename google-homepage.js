(function () {
  'use strict';

  if (window.location.pathname !== '/' || document.getElementById('countdown-extension-dashboard')) return;

  let dashboard = null;
  let card = null;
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

  function link(className, value, url) {
    const element = node('a', className, value);
    element.href = url;
    return element;
  }

  function renderCard(inspiration) {
    card.hidden = !inspiration;
    if (!inspiration) return;
    const main = link('countdown-extension-card-link', '', inspiration.url);
    if (inspiration.image) {
      const image = document.createElement('img');
      image.src = chrome.runtime.getURL(`images/${inspiration.image}`);
      image.alt = '';
      main.append(image);
    }
    main.append(node('span', 'countdown-extension-card-text', inspiration.text));
    card.replaceChildren(main);
    if (inspiration.credit) card.append(link('countdown-extension-credit', `${inspiration.pictured ? `Pictured: ${inspiration.pictured}. ` : ''}Photo: ${inspiration.credit}`, inspiration.creditUrl));
  }

  // Google sometimes shows a left sidebar that pushes the centred content right, so measure from that content.
  function placeCard() {
    const box = dashboard.getBoundingClientRect();
    const pageWidth = document.documentElement.clientWidth;
    const sidebar = Math.max(0, Math.round(box.left + box.right - pageWidth));
    // Google's search box is about 690px wide, which leaves room for the card on each side from 1250px.
    const fits = pageWidth - sidebar >= 1250 && window.innerHeight >= 540;
    card.style.left = `${sidebar + 24}px`;
    card.classList.toggle('countdown-extension-fits', fits);
    dashboard.classList.toggle('countdown-extension-has-card', fits);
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
        // Shown instead of the card when the window is too small for it.
        if (row.inspiration) item.append(link('countdown-extension-inspiration', row.inspiration.text, row.inspiration.url));
        return item;
      }));
      renderCard(rows.map((row) => row.inspiration).find(Boolean));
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
    placeCard();
  }

  function load() {
    CountdownStorage.get().then((stored) => {
      data = stored;
      render();
      window.setInterval(render, 1000);
      window.addEventListener('resize', placeCard);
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
    card = document.createElement('aside');
    card.id = 'countdown-extension-card';
    card.setAttribute('aria-label', 'Daily inspiration');
    card.hidden = true;
    document.body.append(card);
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
