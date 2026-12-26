(function () {
  if (window.__twimziLocalReady) return;
  window.__twimziLocalReady = true;

  var page = (location.pathname.split('/').pop() || 'screen').replace(/\.html?$/i, '');
  var PREFIX = 'twimzi.local.' + page + '.';

  function showMessage(message) {
    var node = document.getElementById('twimzi-local-toast');
    if (!node) {
      node = document.createElement('div');
      node.id = 'twimzi-local-toast';
      node.style.cssText = 'position:fixed;left:16px;right:16px;bottom:24px;z-index:2147483647;background:#172033;color:#fff;padding:12px 16px;border-radius:12px;font:13px sans-serif;box-shadow:0 4px 16px #0003;text-align:center';
      document.body.appendChild(node);
    }
    node.textContent = message;
    node.style.display = 'block';
    clearTimeout(window.__twimziLocalToastTimer);
    window.__twimziLocalToastTimer = setTimeout(function () { node.style.display = 'none'; }, 2600);
  }

  function fieldKey(element, index) {
    return PREFIX + (element.name || element.id || element.getAttribute('aria-label') || ('field-' + index));
  }

  Array.prototype.forEach.call(document.querySelectorAll('input, select, textarea'), function (element, index) {
    if (element.type === 'password' || element.type === 'file') return;
    var key = fieldKey(element, index);
    try {
      var saved = localStorage.getItem(key);
      if (saved !== null) {
        if (element.type === 'checkbox' || element.type === 'radio') element.checked = saved === 'true';
        else element.value = saved;
      }
    } catch (error) {}
    function persist() {
      try {
        localStorage.setItem(key, (element.type === 'checkbox' || element.type === 'radio') ? String(element.checked) : element.value);
      } catch (error) {
        showMessage('Device storage is full; this change was not saved.');
      }
    }
    element.addEventListener('input', persist);
    element.addEventListener('change', persist);
  });

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form || form.tagName !== 'FORM') return;
    event.preventDefault();

    var record = { page: page, savedAt: new Date().toISOString(), fields: {} };
    Array.prototype.forEach.call(form.elements, function (element) {
      var name = element.name || element.id;
      if (!name || element.type === 'password' || element.type === 'file') return;
      if (element.type === 'checkbox' || element.type === 'radio') {
        if (element.checked) record.fields[name] = element.value || true;
      } else {
        record.fields[name] = element.value;
      }
    });

    try {
      var records = JSON.parse(localStorage.getItem('twimzi.local.submissions') || '[]');
      records.push(record);
      localStorage.setItem('twimzi.local.submissions', JSON.stringify(records));
      showMessage('Saved on this device. Backend sync is not connected.');
    } catch (error) {
      showMessage('Could not save locally. Check device storage.');
    }
  }, true);

  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('button');
    if (!button || event.defaultPrevented) return;
    var form = button.closest('form');
    var label = (button.innerText || button.getAttribute('aria-label') || '').trim().toLowerCase();
    if (form && /^(save|publish|create|submit|send|post|add)(\b|\s)/.test(label) && button.type === 'button') {
      event.preventDefault();
      if (typeof form.requestSubmit === 'function') form.requestSubmit();
      else form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    }
  }, false);
})();