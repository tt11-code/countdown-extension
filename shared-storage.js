(function () {
  'use strict';

  const STORAGE_KEY = 'countdownData';
  // Kept apart so that a refresh on the Google page never rewrites the birthday or milestones.
  const SKIPS_KEY = 'inspirationSkips';

  function makeId() {
    return typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function normalize(raw) {
    const source = raw && typeof raw === 'object' ? raw : {};
    const milestones = Array.isArray(source.milestones) ? source.milestones : [];
    const normalizedMilestones = milestones.map((milestone) => ({
      id: typeof milestone.id === 'string' && milestone.id ? milestone.id : makeId(),
      title: typeof milestone.title === 'string' ? milestone.title : '',
      date: typeof milestone.date === 'string' ? milestone.date : '',
      time: typeof milestone.time === 'string' ? milestone.time : '',
      subtitle: typeof milestone.subtitle === 'string' ? milestone.subtitle : ''
    }));
    const validIds = new Set(normalizedMilestones.map((milestone) => milestone.id));
    const order = Array.isArray(source.order)
      ? source.order.filter((id) => id === 'birthday' || validIds.has(id))
      : [];
    normalizedMilestones.forEach((milestone) => {
      if (!order.includes(milestone.id)) order.push(milestone.id);
    });
    if (source.birthday && !order.includes('birthday')) order.unshift('birthday');
    return {
      birthday: typeof source.birthday === 'string' ? source.birthday : '',
      birthdayEnabled: source.birthdayEnabled !== false,
      showInspiration: source.showInspiration !== false,
      inspirationSkips: Number.isSafeInteger(source.inspirationSkips) && source.inspirationSkips > 0 ? source.inspirationSkips : 0,
      milestones: normalizedMilestones,
      order
    };
  }

  function get() {
    return new Promise((resolve, reject) => {
      chrome.storage.local.get([STORAGE_KEY, SKIPS_KEY], (result) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
          return;
        }
        const data = normalize(result[STORAGE_KEY]);
        // Until the first refresh, use the count that versions before 2.3.2 kept in countdownData.
        resolve({ ...data, inspirationSkips: result[SKIPS_KEY] ?? data.inspirationSkips });
      });
    });
  }

  function save(data) {
    const normalized = normalize(data);
    return new Promise((resolve, reject) => {
      chrome.storage.local.set({ [STORAGE_KEY]: normalized }, () => {
        if (chrome.runtime.lastError) reject(new Error(chrome.runtime.lastError.message));
        else resolve(normalized);
      });
    });
  }

  function saveSkips(count) {
    return chrome.storage.local.set({ [SKIPS_KEY]: count });
  }

  window.CountdownStorage = {
    STORAGE_KEY,
    SKIPS_KEY,
    makeId,
    normalize,
    get,
    save,
    saveSkips
  };
}());
