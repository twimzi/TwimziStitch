(function () {
  if (window.__twimziLocalReady) return;
  window.__twimziLocalReady = true;

  var page = (location.pathname.split('/').pop() || 'screen').replace(/\.html?$/i, '');
  var pageKey = page.replace(/^twimzi_/, '');
  var PREFIX = 'twimzi.local.' + page + '.';
  var RECORDS_KEY = 'twimzi.local.records';
  var SUBMISSIONS_KEY = 'twimzi.local.submissions';

  function read(key, fallback) {
    try {
      var value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      showMessage('Device storage is full; this change was not saved.');
      return false;
    }
  }

  function showMessage(message) {
    var node = document.getElementById('twimzi-local-toast');
    if (!node) {
      node = document.createElement('div');
      node.id = 'twimzi-local-toast';
      node.setAttribute('role', 'status');
      node.setAttribute('aria-live', 'polite');
      node.style.cssText = 'position:fixed;left:16px;right:16px;bottom:24px;z-index:2147483647;background:#172033;color:#fff;padding:12px 16px;border-radius:12px;font:13px sans-serif;box-shadow:0 4px 16px #0003;text-align:center';
      document.body.appendChild(node);
    }
    node.textContent = message;
    node.style.display = 'block';
    clearTimeout(window.__twimziLocalToastTimer);
    window.__twimziLocalToastTimer = setTimeout(function () { node.style.display = 'none'; }, 2800);
  }

  function fieldKey(element, index) {
    return PREFIX + (element.name || element.id || element.getAttribute('aria-label') || ('field-' + index));
  }

  function collectFields(root) {
    var fields = {};
    var elements = root ? root.querySelectorAll('input, select, textarea') : [];
    Array.prototype.forEach.call(elements, function (element, index) {
      if (element.type === 'password' || element.type === 'file' || element.disabled) return;
      var name = element.name || element.id || element.getAttribute('aria-label') ||
        element.getAttribute('placeholder') || ('field-' + index);
      if (element.type === 'checkbox' || element.type === 'radio') {
        if (element.checked) fields[name] = element.value || true;
      } else {
        fields[name] = element.value;
      }
    });
    return fields;
  }

  function saveRecord(type, fields, status) {
    var records = read(RECORDS_KEY, []);
    if (!Array.isArray(records)) records = [];
    var record = {
      id: 'local-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8),
      type: type,
      page: pageKey,
      status: status || 'saved locally',
      savedAt: new Date().toISOString(),
      fields: fields || {}
    };
    records.unshift(record);
    if (!write(RECORDS_KEY, records)) return null;
    return record;
  }

  function saveSubmission(form, status) {
    var fields = collectFields(form);
    var typeByPage = {
      create_post: 'post',
      create_product: 'product',
      create_service: 'service',
      publish_offer: 'offer',
      create_story: 'story',
      help_support: 'support_ticket',
      my_profile: 'profile'
    };
    var type = typeByPage[pageKey] || 'form_submission';
    if (type === 'profile') write('twimzi.local.profile', fields);

    var record = saveRecord(type, fields, status || 'submitted locally');
    var submissions = read(SUBMISSIONS_KEY, []);
    if (!Array.isArray(submissions)) submissions = [];
    submissions.unshift({ page: page, savedAt: new Date().toISOString(), fields: fields });
    write(SUBMISSIONS_KEY, submissions);
    return record;
  }

  function persistFormFields() {
    Array.prototype.forEach.call(document.querySelectorAll('input, select, textarea'), function (element, index) {
      if (element.type === 'password' || element.type === 'file') return;
      var key = fieldKey(element, index);
      try {
        var saved = localStorage.getItem(key);
        if (saved !== null) {
          if (element.type === 'checkbox' || element.type === 'radio') element.checked = saved === 'true';
          else if (!element.value) element.value = saved;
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
  }

  function titleFor(record) {
    var fields = record.fields || {};
    var preferred = ['srv-title-input', 'edit-name-input', 'story-caption-input', 'post-text-editor'];
    for (var i = 0; i < preferred.length; i++) {
      if (fields[preferred[i]]) return String(fields[preferred[i]]);
    }
    var values = Object.keys(fields).map(function (key) { return fields[key]; });
    for (var j = 0; j < values.length; j++) {
      if (typeof values[j] === 'string' && values[j].trim()) return values[j].trim();
    }
    return 'Untitled ' + record.type.replace('_', ' ');
  }

  function renderLocalEntries() {
    var listTypes = {
      my_posts: ['post'], my_products: ['product'], my_services: ['service'],
      my_offers: ['offer'], my_stories: ['story'], help_support: ['support_ticket'],
      products: ['product'], services: ['service'], offers_deals: ['offer'],
      community: ['post'], home: ['post', 'product', 'service', 'offer', 'story']
    };
    var records = read(RECORDS_KEY, []);
    if (!Array.isArray(records)) records = [];
    var isSavedHub = pageKey === 'saved_hub';
    var entries = isSavedHub ? read('twimzi.local.savedItems', []) :
      (listTypes[pageKey] ? records.filter(function (record) { return listTypes[pageKey].indexOf(record.type) !== -1; }) : []);
    if (!Array.isArray(entries) || !entries.length) return;

    var main = document.querySelector('main') || document.body;
    var section = document.createElement('section');
    section.className = 'mx-4 my-4 rounded-xl border border-light-outline-variant bg-light-surface dark:bg-dark-surface p-4';
    var heading = document.createElement('h2');
    heading.className = 'font-semibold text-base mb-3';
    heading.textContent = isSavedHub ? 'Saved on this device' : 'Saved on this device';
    section.appendChild(heading);

    entries.slice(0, 30).forEach(function (record, index) {
      var item = document.createElement('article');
      item.className = 'rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container p-3 mb-2';
      var title = document.createElement('p');
      title.className = 'font-medium text-sm';
      title.textContent = record.title || titleFor(record);
      var meta = document.createElement('p');
      meta.className = 'text-xs text-light-on-surface-variant mt-1';
      meta.textContent = isSavedHub ? (record.type || 'Saved item') + ' · saved locally' :
        (record.status || 'saved locally') + ' · ' + new Date(record.savedAt).toLocaleString();
      item.appendChild(title);
      item.appendChild(meta);
      if (isSavedHub) {
        var remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'mt-2 text-xs font-medium text-light-error';
        remove.textContent = 'Remove';
        remove.addEventListener('click', function () {
          var saved = read('twimzi.local.savedItems', []);
          saved = saved.filter(function (savedItem) { return savedItem.key !== record.key; });
          write('twimzi.local.savedItems', saved);
          item.remove();
          if (!saved.length) section.remove();
        });
        item.appendChild(remove);
      }
      section.appendChild(item);
    });
    main.insertBefore(section, main.firstChild);
  }

  persistFormFields();

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form || form.tagName !== 'FORM') return;

    // Password/security actions have their own explicit demo handlers. Never
    // capture password forms as generic local submissions.
    if (pageKey === 'account_security' || form.id === 'change-pw-form') return;

    event.preventDefault();
    saveSubmission(form, 'submitted locally');
    showMessage('Saved on this device. Backend sync is not connected.');
  }, true);

  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('button');
    if (!button || event.defaultPrevented) return;
    var label = (button.innerText || button.getAttribute('aria-label') || '').trim().toLowerCase();
    var id = button.id || '';

    if (pageKey === 'create_post' && (id === 'publish-post-btn' || id === 'save-draft-btn')) {
      var postFields = collectFields(document);
      var postText = document.getElementById('post-text-editor');
      if (postText && postText.value) postFields.content = postText.value;
      var postStatus = id === 'save-draft-btn' ? 'draft' : 'published locally';
      if (!postFields.content && !postFields['post-text-editor']) {
        showMessage('Write something before saving your post.');
        return;
      }
      saveRecord('post', postFields, postStatus);
      showMessage(id === 'save-draft-btn' ? 'Post draft saved on this device.' : 'Post published in local demo mode.');
      return;
    }

    if (pageKey === 'create_story' && id === 'publish-story-btn') {
      var storyFields = collectFields(document);
      var caption = document.getElementById('story-caption-input');
      if (caption && caption.value) storyFields.caption = caption.value;
      saveRecord('story', storyFields, 'published locally · demo only');
      showMessage('Story saved in local demo mode. It is not visible to other users.');
      return;
    }

    if ((pageKey === 'create_product' && label === 'save draft') ||
        (pageKey === 'create_service' && label === 'save draft') ||
        (pageKey === 'publish_offer' && label === 'save draft')) {
      var root = document.querySelector('form') || document;
      var fields = collectFields(root);
      var type = pageKey === 'create_product' ? 'product' : (pageKey === 'create_service' ? 'service' : 'offer');
      var status = label === 'save draft' ? 'draft' : 'published locally';
      saveRecord(type, fields, status);
      if (button.type === 'button') showMessage(type.replace('_', ' ') + (status === 'draft' ? ' draft saved locally.' : ' saved in local demo mode.'));
    }

    if (button.classList.contains('theme-opt')) {
      var selectedTheme = button.dataset.theme || 'system';
      write('twimzi.local.theme', selectedTheme);
    }

    if (button.id === 'theme-toggle-btn') {
      var theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
      write('twimzi.local.theme', theme);
    }

    if (button.classList.contains('city-pick')) {
      write('twimzi.local.city', button.textContent.trim());
    }


  }, false);

  var localImagePicker = document.createElement('input');
  localImagePicker.type = 'file';
  localImagePicker.accept = 'image/*';
  localImagePicker.multiple = true;
  localImagePicker.hidden = true;
  document.body.appendChild(localImagePicker);
  var imagePickerTrigger = null;

  localImagePicker.addEventListener('change', function () {
    var files = Array.prototype.slice.call(localImagePicker.files || []);
    if (!files.length) return;
    var target = imagePickerTrigger;
    var host = target ? (target.closest('section') || target.parentElement) : null;
    if (host) {
      var preview = host.querySelector('.twimzi-local-image-preview');
      if (!preview) {
        preview = document.createElement('div');
        preview.className = 'twimzi-local-image-preview flex flex-wrap gap-2 mt-2';
        host.appendChild(preview);
      }
      files.slice(0, 6).forEach(function (file) {
        if (!file.type || file.type.indexOf('image/') !== 0) return;
        var reader = new FileReader();
        reader.onload = function () {
          var image = document.createElement('img');
          image.src = reader.result;
          image.alt = 'Selected local preview';
          image.style.cssText = 'width:64px;height:64px;object-fit:cover;border-radius:10px;border:1px solid #cbd5e1';
          preview.appendChild(image);
        };
        reader.readAsDataURL(file);
      });
    }
    showMessage(files.length + ' image(s) selected. Preview is local to this device.');
    localImagePicker.value = '';
  });

  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('button');
    if (!button || event.defaultPrevented) return;
    var label = (button.innerText || button.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (/add images|change photo|change banner|upload photo|photo_camera/.test(label) ||
        button.id === 'change-photo-btn' ||
        ((pageKey === 'create_product' || pageKey === 'create_service') && /\badd\b/.test(label))) {
      imagePickerTrigger = button;
      localImagePicker.multiple = label.indexOf('add images') !== -1;
      localImagePicker.click();
    }
  }, false);

  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('button');
    if (!button || event.defaultPrevented) return;
    var label = (button.innerText || button.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().toLowerCase();

    if (pageKey === 'business_profile' && label === 'submit rfq') {
      var enquiry = document.getElementById('enquiry-sheet');
      saveRecord('enquiry', collectFields(enquiry), 'drafted locally · not sent');
      if (enquiry) enquiry.hidden = true;
      showMessage('Enquiry saved on this device. No message was sent.');
      return;
    }

    if (pageKey === 'post_detail' && button.id === 'post-comment-btn') {
      var postInput = document.getElementById('detail-comment-input');
      var postMessage = postInput ? postInput.value.trim() : '';
      if (!postMessage) { if (postInput) postInput.focus(); return; }
      var postList = document.getElementById('comments-list');
      if (postList) {
        var comment = document.createElement('p');
        comment.className = 'rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container p-3 text-sm';
        comment.textContent = 'You · just now: ' + postMessage;
        postList.appendChild(comment);
      }
      saveRecord('comment', { content: postMessage }, 'added locally · demo only');
      if (postInput) postInput.value = '';
      showMessage('Comment added to this local preview.');
      return;
    }

    if (pageKey === 'community' && label === 'post' && button.closest('#comments-sheet')) {
      var commentSheet = document.getElementById('comments-sheet');
      var commentInput = commentSheet ? commentSheet.querySelector('input[placeholder], textarea[placeholder]') : null;
      var commentText = commentInput ? commentInput.value.trim() : '';
      if (!commentText) { if (commentInput) commentInput.focus(); return; }
      var commentList = commentSheet ? commentSheet.querySelector('.overflow-y-auto') : null;
      if (commentList) {
        var bubble = document.createElement('div');
        bubble.className = 'rounded-lg bg-light-primary-container dark:bg-dark-primary-container p-3 text-sm self-end';
        bubble.textContent = 'You · just now: ' + commentText;
        commentList.appendChild(bubble);
      }
      saveRecord('comment', { content: commentText }, 'added locally · demo only');
      if (commentInput) commentInput.value = '';
      showMessage('Comment added to this local preview.');
      return;
    }

    if (pageKey === 'offer_detail' && label === 'done' && button.closest('#redeem-sheet')) {
      var offerTitle = document.querySelector('main h1, main h2');
      var promo = document.getElementById('promo-code-text');
      saveRecord('redemption', { offer: offerTitle ? offerTitle.textContent.trim() : 'Demo offer', code: promo ? promo.textContent.trim() : '' }, 'redeemed in local demo · not transmitted');
      showMessage('Demo redemption recorded on this device only.');
      return;
    }

    if (pageKey === 'settings' && label.endsWith('unblock')) {
      var row = button.parentElement;
      if (row) row.remove();
      showMessage('Account unblocked in this local preview.');
      return;
    }

    if (pageKey === 'community' && label.indexOf('report post') !== -1) {
      var menu = document.getElementById('post-menu-sheet');
      if (menu) menu.hidden = true;
      saveRecord('report', { reason: 'User selected Report post' }, 'saved locally · no report sent');
      showMessage('Report saved in the local demo. Nothing was sent.');
      return;
    }

    if (pageKey === 'community' && label.indexOf('hide post') !== -1) {
      var menuSheet = document.getElementById('post-menu-sheet');
      if (menuSheet) menuSheet.hidden = true;
      showMessage('Post hidden for this screen session.');
      return;
    }

    if (pageKey === 'community' && label.indexOf('save post') !== -1) {
      saveRecord('saved_item', { item: 'Community post' }, 'saved locally');
      showMessage('Post saved in the local demo.');
      return;
    }

    if (button.id === 'mark-all-read-btn') {
      write(PREFIX + 'notifications-read', true);
    }
  }, false);

  function navigateTo(screen) {
    window.location.href = 'twimzi_' + screen + '.html';
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('button');
    if (!button || event.defaultPrevented) return;
    var label = (button.innerText || button.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().toLowerCase();

    if (button.classList.contains('nav-tab')) {
      if (label.indexOf('home') !== -1) { navigateTo('home'); return; }
      if (label.indexOf('explore') !== -1) { navigateTo('businesses'); return; }
      if (label.indexOf('saved') !== -1) { navigateTo('saved_hub'); return; }
    }

    if (button.id === 'add-story-btn') { navigateTo('create_story'); return; }

    if (button.hasAttribute('data-close-sheet') && button.dataset.closeSheet === 'create-sheet') {
      if (label.indexOf('create post') !== -1) { navigateTo('create_post'); return; }
      if (label.indexOf('add story') !== -1) { navigateTo('create_story'); return; }
      if (label.indexOf('add product') !== -1) { navigateTo('create_product'); return; }
      if (label.indexOf('add service') !== -1) { navigateTo('create_service'); return; }
      if (label.indexOf('publish offer') !== -1) { navigateTo('publish_offer'); return; }
    }

    if (button.classList.contains('card-interactive-2') || button.dataset.componentId === 'card-interactive-2') {
      if (label.indexOf('products') !== -1) { navigateTo('products'); return; }
      if (label.indexOf('services') !== -1 || label.indexOf('professionals') !== -1) { navigateTo('services'); return; }
      if (label.indexOf('offers') !== -1) { navigateTo('offers_deals'); return; }
      if (label.indexOf('community') !== -1) { navigateTo('community'); return; }
      if (label.indexOf('businesses') !== -1 || label.indexOf('suppliers') !== -1 || label.indexOf('manufacturers') !== -1) { navigateTo('businesses'); return; }
    }

    if (label === 'explore now' || label === 'explore manufacturers' || label === 'find suppliers') { navigateTo('businesses'); return; }
    if (label.indexOf('view product') !== -1) { navigateTo('products'); return; }
    if (label.indexOf('visit business profile') !== -1 || label === 'visit profile') { navigateTo('business_profile'); return; }

    if (label.endsWith('my profile')) { navigateTo('my_profile'); return; }
    if (label.indexOf('business dashboard') !== -1) { navigateTo('business_dashboard'); return; }
    if (label.endsWith('my products')) { navigateTo('my_products'); return; }
    if (label.endsWith('my services')) { navigateTo('my_services'); return; }
    if (label.endsWith('my offers')) { navigateTo('my_offers'); return; }
    if (label.endsWith('my posts')) { navigateTo('my_posts'); return; }
    if (label.endsWith('my stories')) { navigateTo('my_stories'); return; }
    if (label === 'notifications' || label.indexOf('notifications,') === 0) { navigateTo('notifications'); return; }
    if (label.endsWith('settings')) { navigateTo('settings'); return; }
    if (label.indexOf('help') !== -1 && label.indexOf('support') !== -1) { navigateTo('help_support'); return; }

    if (label.indexOf('contact supplier') !== -1 || label === 'enquire' || label === 'consult' || label === 'book') {
      showMessage('Enquiry action is running in local demo mode. No message has been sent.');
      return;
    }
    if (label === 'register your business' || label === 'logout' || label === 'request delete') {
      showMessage('This account action will be connected during the authentication/backend phase.');
      return;
    }
  }, false);

  var savedTheme = read('twimzi.local.theme', null);
  if (savedTheme === 'dark') document.documentElement.classList.add('dark');
  if (savedTheme === 'light') document.documentElement.classList.remove('dark');

  if (pageKey === 'my_profile') {
    var profile = read('twimzi.local.profile', null);
    if (profile) {
      var name = profile['edit-name-input'];
      var bio = profile['edit-bio-input'];
      if (name && document.getElementById('profile-display-name')) document.getElementById('profile-display-name').textContent = name;
      if (bio && document.getElementById('profile-display-bio')) document.getElementById('profile-display-bio').textContent = bio;
    }
  }

  var persistentToggles = document.querySelectorAll('.fav-toggle, .save-toggle, .save-post-btn, .like-btn, .like-post-btn, #detail-save-btn, #save-detail-btn, #save-supplier-btn, #like-detail-btn, #follow-author-btn, .follow-biz-btn');
  Array.prototype.forEach.call(persistentToggles, function (button, index) {
    var key = PREFIX + 'toggle-' + index;
    var isLike = button.classList.contains('like-btn') || button.classList.contains('like-post-btn') || button.id === 'like-detail-btn';
    var isFollow = button.classList.contains('follow-biz-btn') || button.id === 'follow-author-btn';
    var active = read(key, false) === true;
    if (active) {
      if (button.classList.contains('fav-toggle')) button.classList.add('text-brand-accent');
      else button.classList.add(isLike ? 'text-light-tertiary' : 'text-light-primary');
      if (isFollow) {
        button.dataset.following = 'true';
        button.textContent = 'Following';
        button.classList.add('bg-light-primary-container', 'text-light-on-primary-container');
      }
      var icon = button.querySelector('.material-symbols-outlined');
      if (icon) icon.textContent = button.classList.contains('like-btn') ? 'thumb_up' : (isLike || button.classList.contains('fav-toggle') ? 'favorite' : 'bookmark');
    }
    button.addEventListener('click', function () {
      window.setTimeout(function () {
        var nowActive = isFollow ? button.dataset.following === 'true' || button.textContent.trim() === 'Following' :
          button.classList.contains(isLike ? 'text-light-tertiary' : (button.classList.contains('fav-toggle') ? 'text-brand-accent' : 'text-light-primary'));
        write(key, nowActive);
        if (!isLike && !isFollow) {
          var container = button;
          for (var depth = 0; depth < 5 && container.parentElement; depth++) {
            container = container.parentElement;
            if (container.querySelector('h2, h3, h4')) break;
          }
          var titleNode = container.querySelector('h2, h3, h4');
          var itemTitle = titleNode ? titleNode.textContent.trim() : (button.getAttribute('aria-label') || container.textContent.trim()).slice(0, 100);
          var itemType = pageKey === 'businesses' || pageKey === 'business_profile' ? 'business' :
            (pageKey === 'products' ? 'product' : (pageKey === 'services' ? 'service' :
            (pageKey === 'offers_deals' || pageKey === 'offer_detail' ? 'offer' :
            (pageKey === 'community' || pageKey === 'post_detail' || pageKey === 'home' ? 'post' : 'saved item'))));
          var savedItems = read('twimzi.local.savedItems', []);
          if (!Array.isArray(savedItems)) savedItems = [];
          var itemKey = pageKey + ':' + index + ':' + itemTitle;
          savedItems = savedItems.filter(function (item) { return item.key !== itemKey; });
          if (nowActive) savedItems.unshift({ key: itemKey, type: itemType, title: itemTitle, savedAt: new Date().toISOString() });
          write('twimzi.local.savedItems', savedItems);
        }
      }, 0);
    });
  });

  document.querySelectorAll('form[role="search"]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var input = form.querySelector('input[type="search"], input[type="text"]');
      var query = input ? input.value.trim().toLowerCase() : '';
      if (!query) {
        document.querySelectorAll('main section, .business-card, .product-card, .service-card, .offer-card, .feed-post, .post-card').forEach(function (item) { item.hidden = false; });
        showMessage('Search cleared.');
        return;
      }
      var cards = document.querySelectorAll('.business-card, .product-card, .service-card, .offer-card, .feed-post, .post-card');
      var visible = 0;
      if (cards.length) {
        Array.prototype.forEach.call(cards, function (card) {
          var match = card.textContent.toLowerCase().indexOf(query) !== -1;
          card.hidden = !match;
          if (match) visible++;
        });
      } else {
        var sections = document.querySelectorAll('main section');
        Array.prototype.forEach.call(sections, function (section) {
          var match = section.textContent.toLowerCase().indexOf(query) !== -1;
          section.hidden = !match;
          if (match) visible++;
        });
      }
      showMessage(visible ? visible + ' matching section(s)/item(s) found.' : 'No matching demo items found.');
    }, true);
  });

  document.querySelectorAll('.like-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      var active = button.classList.toggle('text-light-tertiary');
      var icon = button.querySelector('.material-symbols-outlined');
      if (icon) icon.textContent = active ? 'thumb_up' : 'thumb_up';
      var count = button.querySelector('.like-count');
      if (count) count.textContent = String(Math.max(0, parseInt(count.textContent || '0', 10) + (active ? 1 : -1)));
    });
  });

  document.querySelectorAll('[aria-label*="Share"], [aria-label^="Share"]').forEach(function (button) {
    button.addEventListener('click', function () {
      var shareText = document.title + ' — Twimzi local demo';
      if (navigator.share) {
        navigator.share({ title: document.title, text: shareText }).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText).then(function () { showMessage('Share text copied.'); }).catch(function () { showMessage('Sharing is unavailable in this demo.'); });
      } else {
        showMessage('Sharing is unavailable in this demo.');
      }
    });
  });

  renderLocalEntries();
})();