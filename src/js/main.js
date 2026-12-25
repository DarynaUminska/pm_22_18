const { isArray } = Array;

function setPersonData(data) {
  const personEl = document.getElementById('personName');
  if (!personEl) return;

  const fullName = `${data.firstName ?? ''} ${data.lastName ?? ''}`.trim();
  personEl.textContent = fullName;
}

function renderSkillsList(items, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Очищаємо контейнер перед вставкою
  container.innerHTML = '';

  if (!isArray(items) || items.length === 0) {
    container.textContent = 'Дані про навички відсутні.';
    return;
  }

  const fragment = document.createDocumentFragment();

  items.forEach(function (item) {
    const li = document.createElement('li');
    li.className = 'd-flex align-items-center';

    const label = document.createElement('span');
    label.textContent = item.name;

    const progress = document.createElement('div');
    progress.className = 'progress skill-progress';

    const bar = document.createElement('div');
    bar.className = 'progress-bar';
    const safeLevel = Math.max(0, Math.min(100, +(item.level) || 0));
    bar.style.width = `${safeLevel}%`;

    progress.appendChild(bar);
    li.append(label, progress);
    fragment.appendChild(li);
  });

  container.appendChild(fragment);
}

function showErrorMessage(message) {
  console.error(message);

  let alertEl = document.getElementById('ajaxErrorAlert');
  if (!alertEl) {
    alertEl = document.createElement('div');
    alertEl.id = 'ajaxErrorAlert';
    alertEl.className = 'alert alert-warning text-center m-2 py-2 small';
    alertEl.setAttribute('role', 'alert');
    document.body.prepend(alertEl);
  }

  alertEl.textContent = message;
}

function loadPortfolioData() { // основна функція асинхронного завантаження
  fetch('./data.json')
    .then(function (response) {
      if (!response.ok) {
        throw new Error('HTTP статус: ' + response.status);
      }
      return response.json(); // також повертає проміс
    })
    .then(function (data) {
      setPersonData(data);
      renderSkillsList(data.skills, 'dynamicSkillsList');
    })
    .catch(function (error) {
      showErrorMessage('Не вдалося завантажити дані (data.json). Перевірте локальний сервер або файл даних.');
      console.error('Помилка завантаження data.json:', error);
    });
}

function initToggleButtons() {
  const arrows = document.querySelectorAll('[data-toggle-arrow]');

  arrows.forEach(function (arrow) {
    arrow.addEventListener('click', function () {
      const targetSelector = arrow.getAttribute('data-target');
      const hiddenClass = arrow.getAttribute('data-hidden-class') || 'd-none';
      const rotatedClass = arrow.getAttribute('data-rotated-class') || 'is-rotated';

      if (!targetSelector) return;
      const contentEl = document.querySelector(targetSelector);
      if (!contentEl) return;

      contentEl.classList.toggle(hiddenClass);
      arrow.classList.toggle(rotatedClass);
    });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  loadPortfolioData();
  initToggleButtons();
});