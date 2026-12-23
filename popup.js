(function () {
  'use strict';

  const milestonesElement = document.getElementById('milestones');
  const editor = document.getElementById('editor');
  const milestoneForm = document.getElementById('milestone-form');
  let data;
  let pendingDeleteId = '';

  function showMessage(id, text) { document.getElementById(id).textContent = text; }
  function text(tag, className, value) { const node = document.createElement(tag); node.className = className; node.textContent = value; return node; }
  function button(label, action) { const node = document.createElement('button'); node.type = 'button'; node.textContent = label; node.dataset.action = action; return node; }
  function iconButton(label, action, disabled) {
    const node = button('', action);
    node.className = 'icon';
    node.title = label;
    node.setAttribute('aria-label', label);
    node.disabled = Boolean(disabled);
    node.innerHTML = `<svg aria-hidden="true"><use href="#icon-${action}"></use></svg>`;
    return node;
  }

  function render() {
    document.getElementById('birthday-date').value = data.birthday || '';
    document.getElementById('birthday-enabled').checked = data.birthdayEnabled;
    document.getElementById('show-inspiration').checked = data.showInspiration;
    milestonesElement.replaceChildren();
    const byId = new Map(data.milestones.map((milestone) => [milestone.id, milestone]));
    data.order.forEach((id, index) => {
      const birthday = id === 'birthday';
      const milestone = birthday ? null : byId.get(id);
      if (!birthday && !milestone) return;
      const row = document.createElement('article');
      row.className = 'milestone-row';
      row.dataset.id = id;
      const label = document.createElement('div');
      label.append(
        text('p', 'milestone-name', `${index + 1}. ${birthday ? 'Birthday countdown' : milestone.title}`),
        text('p', 'milestone-meta', birthday ? (data.birthday ? `Turns ${CountdownLogic.nextBirthday(data.birthday, new Date()).age}` : 'No date saved') : `${milestone.date}${milestone.time ? ` at ${milestone.time}` : ''}${milestone.subtitle ? ` - ${milestone.subtitle}` : ''}`)
      );
      row.append(label);
      if (pendingDeleteId === id) {
        row.append(button('Confirm delete', 'confirm-delete'), button('Cancel', 'cancel-delete'));
      } else {
        row.append(
          iconButton('Move up', 'up', index === 0),
          iconButton('Move down', 'down', index === data.order.length - 1),
          iconButton(birthday ? 'Edit date' : 'Edit', 'edit')
        );
        if (!birthday) row.append(iconButton('Delete', 'delete'));
      }
      milestonesElement.appendChild(row);
    });
  }

  function openEditor(milestone) {
    milestoneForm.reset();
    document.getElementById('editor-heading').textContent = milestone ? 'Edit milestone' : 'Add milestone';
    document.getElementById('editing-id').value = milestone ? milestone.id : '';
    if (milestone) {
      document.getElementById('milestone-title').value = milestone.title;
      document.getElementById('milestone-date').value = milestone.date;
      document.getElementById('milestone-time').value = milestone.time;
      document.getElementById('milestone-subtitle').value = milestone.subtitle;
    }
    showMessage('editor-message', '');
    editor.hidden = false;
    document.getElementById('milestone-title').focus();
  }

  async function updateData(mutator) {
    const latest = await CountdownStorage.get();
    mutator(latest);
    data = await CountdownStorage.save(latest);
    return data;
  }

  document.getElementById('add-button').addEventListener('click', () => openEditor());
  document.getElementById('cancel-button').addEventListener('click', () => { editor.hidden = true; });
  document.getElementById('birthday-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const birthday = document.getElementById('birthday-date').value;
    if (!CountdownLogic.parseDateOnly(birthday) || new Date(`${birthday}T00:00:00`) > new Date()) {
      showMessage('birthday-message', 'Enter a valid date of birth in the past.');
      return;
    }
    await updateData((latest) => {
      latest.birthday = birthday;
      latest.birthdayEnabled = document.getElementById('birthday-enabled').checked;
      if (!latest.order.includes('birthday')) latest.order.unshift('birthday');
    });
    showMessage('birthday-message', 'Birthday saved.');
  });
  document.getElementById('remove-birthday-button').addEventListener('click', async () => {
    await updateData((latest) => {
      latest.birthday = '';
      latest.birthdayEnabled = false;
      latest.order = latest.order.filter((id) => id !== 'birthday');
    });
    render();
    showMessage('birthday-message', 'Saved birthday removed.');
  });
  document.getElementById('birthday-enabled').addEventListener('change', async (event) => {
    if (data.birthday) await updateData((latest) => { latest.birthdayEnabled = event.target.checked; });
    else showMessage('birthday-message', 'Save a birthday to apply this setting.');
  });
  document.getElementById('show-inspiration').addEventListener('change', async (event) => {
    await updateData((latest) => { latest.showInspiration = event.target.checked; });
  });

  milestonesElement.addEventListener('click', async (event) => {
    const target = event.target.closest('button');
    if (!target) return;
    const action = target.dataset.action;
    const row = target.closest('.milestone-row');
    if (!action || !row) return;
    const index = data.order.indexOf(row.dataset.id);
    if (index < 0) return;
    if (action === 'edit') {
      if (row.dataset.id === 'birthday') document.getElementById('birthday-date').focus();
      else openEditor(data.milestones.find((item) => item.id === row.dataset.id));
    } else if (action === 'delete') { pendingDeleteId = row.dataset.id; render(); }
    else if (action === 'cancel-delete') { pendingDeleteId = ''; render(); }
    else if (action === 'confirm-delete') {
      await updateData((latest) => {
        latest.milestones = latest.milestones.filter((item) => item.id !== row.dataset.id);
        const latestIndex = latest.order.indexOf(row.dataset.id);
        if (latestIndex >= 0) latest.order.splice(latestIndex, 1);
      });
      pendingDeleteId = '';
      render();
    } else if (action === 'up' && index > 0) {
      await updateData((latest) => {
        const latestIndex = latest.order.indexOf(row.dataset.id);
        if (latestIndex > 0) [latest.order[latestIndex - 1], latest.order[latestIndex]] = [latest.order[latestIndex], latest.order[latestIndex - 1]];
      });
      render();
    } else if (action === 'down' && index < data.order.length - 1) {
      await updateData((latest) => {
        const latestIndex = latest.order.indexOf(row.dataset.id);
        if (latestIndex >= 0 && latestIndex < latest.order.length - 1) [latest.order[latestIndex + 1], latest.order[latestIndex]] = [latest.order[latestIndex], latest.order[latestIndex + 1]];
      });
      render();
    }
  });

  milestoneForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const entry = {
      id: document.getElementById('editing-id').value || CountdownStorage.makeId(),
      title: document.getElementById('milestone-title').value.trim(),
      date: document.getElementById('milestone-date').value,
      time: document.getElementById('milestone-time').value,
      subtitle: document.getElementById('milestone-subtitle').value.trim()
    };
    if (!entry.title || !CountdownLogic.parseDateOnly(entry.date)) { showMessage('editor-message', 'Enter a title and valid target date.'); return; }
    await updateData((latest) => {
      const index = latest.milestones.findIndex((item) => item.id === entry.id);
      if (index < 0) { latest.milestones.push(entry); latest.order.push(entry.id); } else latest.milestones[index] = entry;
    });
    editor.hidden = true;
    render();
  });

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'local' || !changes[CountdownStorage.STORAGE_KEY]) return;
    data = CountdownStorage.normalize(changes[CountdownStorage.STORAGE_KEY].newValue);
    render();
  });

  CountdownStorage.get().then((stored) => {
    data = stored;
    render();
  }).catch((error) => showMessage('birthday-message', `Unable to load settings: ${error.message}`));
}());
