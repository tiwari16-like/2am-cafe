/**
 * main.js
 * -------
 * Entry point for the "2 A.M." Pure 3D Study Cafe client.
 * Mounts the Three.js 3D voxel cafe world (`window.Cafe3D`), wires all
 * HUD drawers (Tasks, Desk & Shop, Notes, Leaderboards, Chat, Avatar
 * Customizer for Gauri, Divya, Yuri, Michael, JJ & friends), and Socket.IO.
 */

(function startCafe() {
  const gameContainer = document.getElementById('game-container');
  const worldLabels = document.getElementById('world-labels');

  // Compatibility shim so all HUD code works seamlessly with Three.js 3D
  const game = {
    input: { keyboard: { enabled: true } },
    registry: {
      _map: new Map(),
      get(k) { return this._map.get(k); },
      set(k, v) { this._map.set(k, v); }
    }
  };
  window.CAFE_GAME = game;

  // ---------------------------------------------------------------------------
  // DOM References
  // ---------------------------------------------------------------------------
  const serverPill = document.getElementById('server-pill');
  const serverLabel = document.getElementById('server-label');
  const onlineCount = document.getElementById('online-count');
  const btnAvatarOpen = document.getElementById('btn-avatar-open');
  const btnOverview = document.getElementById('btn-overview');
  const btnBounds = document.getElementById('btn-bounds');
  const btnKick = document.getElementById('btn-kick');
  const btnPondToss = document.getElementById('btn-pond-toss');
  const btnHelpPing = document.getElementById('btn-help-ping');
  const btnNightMode = document.getElementById('btn-night-mode');
  const btnAmbienceToggle = document.getElementById('btn-ambience-toggle');
  const ambiencePanel = document.getElementById('ambience-panel');
  const btnAmbienceClose = document.getElementById('btn-ambience-close');
  const btnMenuToggle = document.getElementById('btn-menu-toggle');
  const btnMenuMin = document.getElementById('btn-menu-min');
  const menuPanel = document.getElementById('menu-panel');
  const menuGrid = document.getElementById('menu-grid');
  const musicSelect = document.getElementById('music-select');
  const btnGroupStudy = document.getElementById('btn-group-study');
  const btnHostToggle = document.getElementById('btn-host-toggle');
  const btnHostMin = document.getElementById('btn-host-min');
  const btnInstallApp = document.getElementById('btn-install-app');

  const spotifyPanel = document.getElementById('spotify-panel');
  const spotifyTitle = document.getElementById('spotify-title');
  const spotifyOpenLink = document.getElementById('spotify-open-link');
  const spotifyIframe = document.getElementById('spotify-iframe');
  const btnSpotifyClose = document.getElementById('btn-spotify-close');

  const hostLoginModal = document.getElementById('host-login-modal');
  const hostLoginForm = document.getElementById('host-login-form');
  const hostPasscodeInput = document.getElementById('host-passcode-input');
  const hostLoginError = document.getElementById('host-login-error');
  const btnHostLoginClose = document.getElementById('btn-host-login-close');

  const hostPanel = document.getElementById('host-panel');
  const btnScreenMsg = document.getElementById('btn-screen-msg');
  const btnScreenLb = document.getElementById('btn-screen-lb');
  const hostScreenInput = document.getElementById('host-screen-input');
  const btnScreenSend = document.getElementById('btn-screen-send');
  const hostScreenTab = document.getElementById('host-screen-tab');
  const hostStudentsList = document.getElementById('host-students-list');
  const hostNotesList = document.getElementById('host-notes-list');
  const hostActivityList = document.getElementById('host-activity-list');
  const btnTasksToggle = document.getElementById('btn-tasks-toggle');
  const btnTasksMin = document.getElementById('btn-tasks-min');
  const btnShopToggle = document.getElementById('btn-shop-toggle');
  const btnShopMin = document.getElementById('btn-shop-min');
  const btnNotesToggle = document.getElementById('btn-notes-toggle');
  const btnNotesMin = document.getElementById('btn-notes-min');
  const btnRanksToggle = document.getElementById('btn-ranks-toggle');
  const btnRanksMin = document.getElementById('btn-ranks-min');
  const btnChatToggle = document.getElementById('btn-chat-toggle');
  const btnChatMin = document.getElementById('btn-chat-min');

  const zoneInspector = document.getElementById('zone-inspector');
  const tasksPanel = document.getElementById('tasks-panel');
  const shopPanel = document.getElementById('shop-panel');
  const notesPanel = document.getElementById('notes-panel');
  const ranksPanel = document.getElementById('ranks-panel');
  const ranksTabs = document.getElementById('ranks-tabs');
  const mentorForm = document.getElementById('mentor-form');
  const mentorTopic = document.getElementById('mentor-topic');
  const mentorName = document.getElementById('mentor-name');
  const projectForm = document.getElementById('project-form');
  const projectName = document.getElementById('project-name');
  const projectStack = document.getElementById('project-stack');
  const ranksList = document.getElementById('ranks-list');
  const hudNotesCount = document.getElementById('hud-notes-count');
  const noteForm = document.getElementById('note-form');
  const noteDesk = document.getElementById('note-desk');
  const noteTopic = document.getElementById('note-topic');
  const noteTitle = document.getElementById('note-title');
  const noteContent = document.getElementById('note-content');
  const noteFilterDesk = document.getElementById('note-filter-desk');
  const notesList = document.getElementById('notes-list');
  const notesGuestHint = document.getElementById('notes-guest-hint');
  const notesHostSection = document.getElementById('notes-host-section');
  const notesPanelTitle = document.getElementById('notes-panel-title');
  const hudBalanceCount = document.getElementById('hud-balance-count');
  const shopBalance = document.getElementById('shop-balance');
  const shopTotal = document.getElementById('shop-total');
  const ownedDeskLabel = document.getElementById('owned-desk-label');
  const deskSelect = document.getElementById('desk-select');
  const btnClaimDesk = document.getElementById('btn-claim-desk');
  const btnGotoDesk = document.getElementById('btn-goto-desk');
  const deskSlotsBar = document.getElementById('desk-slots-bar');
  const shopList = document.getElementById('shop-list');
  const hudTierBadge = document.getElementById('hud-tier-badge');
  const hudTierName = document.getElementById('hud-tier-name');
  const hudCoffeeCount = document.getElementById('hud-coffee-count');
  const tierIcon = document.getElementById('tier-icon');
  const tierTitle = document.getElementById('tier-title');
  const tierSub = document.getElementById('tier-sub');
  const coffeeTotal = document.getElementById('coffee-total');
  const tierProgressFill = document.getElementById('tier-progress-fill');
  const tierNextLabel = document.getElementById('tier-next-label');
  const tierLadder = document.getElementById('tier-ladder');
  const welcomeBanner = document.getElementById('welcome-banner');
  const btnClaimWelcome = document.getElementById('btn-claim-welcome');
  const taskForm = document.getElementById('task-form');
  const taskTopic = document.getElementById('task-topic');
  const taskTitle = document.getElementById('task-title');
  const topicFilters = document.getElementById('topic-filters');
  const taskList = document.getElementById('task-list');
  const tierToast = document.getElementById('tier-toast');

  const chatPanel = document.getElementById('chat-panel');
  const chatMessages = document.getElementById('chat-messages');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatHeaderLabel = chatPanel.querySelector('.panel-header span');

  // Simplified Avatar Join Modal Elements (No buddy dropdown or seat picker)
  const avatarModal = document.getElementById('avatar-modal');
  const avatarPreview = document.getElementById('avatar-preview');
  const avatarNameInput = document.getElementById('avatar-name');
  const optBranch = document.getElementById('opt-branch');
  const optMode = document.getElementById('opt-mode');
  const optTopic = document.getElementById('opt-topic');
  const btnAvatarClose = document.getElementById('btn-avatar-close');
  const btnAvatarRandom = document.getElementById('btn-avatar-random');
  const btnAvatarEnter = document.getElementById('btn-avatar-enter');
  const optPreset = document.getElementById('opt-preset');
  const presetVibeFields = document.getElementById('preset-vibe-fields');
  const optOutfitVibe = document.getElementById('opt-outfit-vibe');
  const optPresetAcc = document.getElementById('opt-preset-acc');
  const customFields = document.getElementById('custom-fields');
  const optHairStyle = document.getElementById('opt-hair-style');
  const optHairColor = document.getElementById('opt-hair-color');
  const optSkinTone = document.getElementById('opt-skin-tone');
  const optTopColor = document.getElementById('opt-top-color');
  const optPantsColor = document.getElementById('opt-pants-color');
  const optAccessory = document.getElementById('opt-accessory');

  let cafeState = null;
  let activeTopicFilter = 'All';
  let activeRankTab = 'students';
  let toastTimer = null;

  // ---------------------------------------------------------------------------
  // Load Saved Player Profile & Simplified Avatar Builder Controls
  // ---------------------------------------------------------------------------
  function loadSavedProfile() {
    try {
      const raw = localStorage.getItem('2am_profile');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.avatar) return parsed;
      }
    } catch (_e) {
      // ignore storage errors
    }
    return {
      name: 'Student',
      branch: 'CSE',
      mode: 'Deep Study',
      topic: 'DSA',
      avatar: { preset: 'avatar3', outfitVibe: 'original', accessory: 'none' }
    };
  }

  let currentProfile = loadSavedProfile();
  let draftProfile = JSON.parse(JSON.stringify(currentProfile));
  let onlinePlayersCache = [];
  window.CAFE_PROFILE = currentProfile;

  function populateSelect(selectEl, items) {
    if (!selectEl) return;
    selectEl.innerHTML = '';
    items.forEach((item) => {
      const opt = document.createElement('option');
      if (typeof item === 'string') {
        opt.value = item;
        opt.textContent = item;
      } else {
        opt.value = item.id;
        opt.textContent = item.label;
      }
      selectEl.appendChild(opt);
    });
  }

  // Avatar inspo presets (excluding owner preset 'gauri' for guest selector)
  const inspoPresets = window.AvatarBuilder.PRESETS.filter((p) => p.id !== 'gauri');
  populateSelect(optPreset, inspoPresets);
  populateSelect(optBranch, window.CAFE_CONFIG.BRANCHES || ['CSE', 'IT', 'ECE', 'AI/ML', 'Other']);
  populateSelect(optMode, window.CAFE_CONFIG.MODES || ['Deep Study', 'Debugging', 'Revision', 'Group Study', 'Chilling']);
  populateSelect(optTopic, window.CAFE_CONFIG.TOPICS || ['DSA', 'DBMS', 'OS', 'Networks']);
  populateSelect(optOutfitVibe, window.AvatarBuilder.OUTFIT_VIBES);
  populateSelect(optPresetAcc, window.AvatarBuilder.ACCESSORIES);
  populateSelect(optHairStyle, window.AvatarBuilder.HAIR_STYLES);
  populateSelect(optHairColor, window.AvatarBuilder.HAIR_COLORS);
  populateSelect(optSkinTone, window.AvatarBuilder.SKIN_TONES);
  populateSelect(optTopColor, window.AvatarBuilder.TOP_COLORS);
  populateSelect(optPantsColor, window.AvatarBuilder.PANTS_COLORS);
  populateSelect(optAccessory, window.AvatarBuilder.ACCESSORIES);

  function syncAvatarModalFields() {
    avatarNameInput.value = draftProfile.name || '';
    if (optBranch) optBranch.value = draftProfile.branch || 'CSE';
    if (optMode) optMode.value = draftProfile.mode || 'Deep Study';
    if (optTopic) optTopic.value = draftProfile.topic || 'DSA';
    const rawPreset = draftProfile.avatar?.preset || 'avatar3';
    const preset = (!isHostMode && rawPreset === 'gauri') ? 'avatar3' : rawPreset;
    const isCustom = preset === 'custom';

    optPreset.value = preset;
    presetVibeFields.classList.toggle('hidden', isCustom);
    customFields.classList.toggle('hidden', !isCustom);

    if (isCustom) {
      optHairStyle.value = draftProfile.avatar.hairStyle || 'short';
      optHairColor.value = draftProfile.avatar.hairColor || 'midnight';
      optSkinTone.value = draftProfile.avatar.skinTone || 'warm';
      optTopColor.value = draftProfile.avatar.topColor || 'indigo-hoodie';
      optPantsColor.value = draftProfile.avatar.pantsColor || 'denim';
      optAccessory.value = draftProfile.avatar.accessory || 'none';
    } else {
      optOutfitVibe.value = draftProfile.avatar?.outfitVibe || 'original';
      optPresetAcc.value = draftProfile.avatar?.accessory || 'none';
    }

    window.AvatarBuilder.renderPreview(avatarPreview, { ...draftProfile.avatar, preset }, 3);
  }

  function updateDraftFromSelects() {
    const preset = optPreset.value || 'avatar3';
    const isCustom = preset === 'custom';
    presetVibeFields.classList.toggle('hidden', isCustom);
    customFields.classList.toggle('hidden', !isCustom);

    if (isCustom) {
      draftProfile.avatar = {
        preset: 'custom',
        hairStyle: optHairStyle.value,
        hairColor: optHairColor.value,
        skinTone: optSkinTone.value,
        topColor: optTopColor.value,
        pantsColor: optPantsColor.value,
        accessory: optAccessory.value
      };
    } else {
      draftProfile.avatar = {
        preset,
        outfitVibe: optOutfitVibe.value || 'original',
        accessory: optPresetAcc.value || 'none'
      };
    }
    window.AvatarBuilder.renderPreview(avatarPreview, draftProfile.avatar, 3);
  }

  optPreset.addEventListener('change', () => {
    const p = optPreset.value;
    const defaultNames = { avatar3: 'Divya', avatar2: 'Yuri', avatar4: 'Michael', avatar5: 'JJ' };
    if (defaultNames[p] && (!avatarNameInput.value.trim() || ['Student', 'Divya', 'Yuri', 'Michael', 'JJ', 'Friend'].includes(avatarNameInput.value.trim()))) {
      avatarNameInput.value = defaultNames[p];
    }
    updateDraftFromSelects();
  });

  [optOutfitVibe, optPresetAcc, optHairStyle, optHairColor, optSkinTone, optTopColor, optPantsColor, optAccessory].forEach((sel) => {
    sel.addEventListener('change', updateDraftFromSelects);
  });

  btnAvatarRandom.addEventListener('click', () => {
    draftProfile.avatar = window.AvatarBuilder.randomConfig();
    if (!avatarNameInput.value.trim() || avatarNameInput.value.trim() === 'Gouri') {
      draftProfile.name = 'Friend';
    }
    syncAvatarModalFields();
  });

  function setAvatarModalOpen(open) {
    avatarModal.classList.toggle('hidden', !open);
    if (open) {
      draftProfile = JSON.parse(JSON.stringify(currentProfile));
      syncAvatarModalFields();
    }
    if (game.input && game.input.keyboard) {
      game.input.keyboard.enabled = !open;
    }
  }

  btnAvatarOpen.addEventListener('click', () => setAvatarModalOpen(true));
  btnAvatarClose.addEventListener('click', () => setAvatarModalOpen(false));

  // Pause keyboard capture whenever typing or customizing avatar
  const textInputs = [
    chatInput, taskTitle, taskTopic, deskSelect, avatarNameInput,
    optPreset, optBranch, optMode, optTopic, optOutfitVibe, optPresetAcc,
    optHairStyle, optHairColor, optSkinTone, optTopColor, optPantsColor, optAccessory,
    noteDesk, noteTopic, noteTitle, noteContent, noteFilterDesk,
    mentorTopic, mentorName, projectName, projectStack, hostScreenInput
  ];
  window.CAFE_UI = {
    isTyping: () => !avatarModal.classList.contains('hidden') || textInputs.includes(document.activeElement),
    onCounterInteract: () => claimWelcomeCoffee(true),
    onHoverZone: (info) => {
      if (!zoneInspector || !info) return;
      zoneInspector.textContent = `${info.label} [${info.tx}, ${info.ty}]`;
      zoneInspector.classList.toggle('blocked', !info.walkable);
    },
    onDeskFocus: (deskName) => {
      if (noteDesk && deskName) noteDesk.value = deskName;
    },
    onEditBuddy: (buddyId) => {
      setAvatarModalOpen(true, `buddy:${buddyId}`);
    },
    onBigScreenClick: () => {
      if (!isHostMode || !hostToken || !cafeState?.bigScreen) return;
      const nextMode = cafeState.bigScreen.mode === 'leaderboard' ? 'message' : 'leaderboard';
      updateBigScreenOnServer({
        mode: nextMode,
        leaderboardTab: cafeState.bigScreen.leaderboardTab || 'mentors',
        message: cafeState.bigScreen.message
      });
    }
  };

  textInputs.push(hostScreenInput, hostPasscodeInput);

  // Private Owner / Host Authentication (ONLY Gauri with HOST_KEY can unlock!)
  const urlParams = new URLSearchParams(window.location.search);
  const wantsHost = urlParams.get('host') === 'true';
  let hostToken = localStorage.getItem('2am_host_token') || '';
  let isHostMode = false;
  let hostActivityCache = [];
  const typingBySocket = new Map();

  function setHostLoginOpen(open) {
    if (!hostLoginModal) return;
    hostLoginModal.classList.toggle('hidden', !open);
    hostLoginError.classList.add('hidden');
    if (open) {
      hostPasscodeInput.value = '';
      setTimeout(() => hostPasscodeInput.focus(), 50);
    }
  }

  function applyVerifiedHostUI() {
    isHostMode = true;
    window.IS_HOST_MODE = true;
    btnHostToggle.classList.remove('hidden');
    btnHostToggle.classList.add('active');
    currentProfile = {
      name: 'Gouri',
      branch: 'Owner',
      mode: 'Hosting Cafe',
      topic: '2 A.M. Cafe',
      avatar: { preset: 'gauri', outfitVibe: 'original', accessory: 'none' },
      isHost: true
    };
    window.CAFE_PROFILE = currentProfile;
    chatHeaderLabel.textContent = 'Cafe Chat (Gouri 👑)';
    setAvatarModalOpen(false);
    setHostLoginOpen(false);
    setHostOpen(true);
    if (cafeState) renderNotesPanel(cafeState);
    if (window.CAFE_SCENE) window.CAFE_SCENE.applyLocalProfile(currentProfile);
    if (socket && socketConnected) {
      socket.emit('host:auth', { token: hostToken });
      if (!hasJoined) {
        hasJoined = true;
        socket.emit('player:join', { ...currentProfile, hostToken });
      }
    }
    fetch('/api/notes', {
      headers: { Authorization: `Bearer ${hostToken}` }
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.notes) && cafeState) {
          cafeState.notes = data.notes;
          renderNotesPanel(cafeState);
          renderHostNotes();
          if (window.CAFE_SCENE) window.CAFE_SCENE.syncDeskNotes(data.notes);
        }
      })
      .catch(() => {});
    fetch('/api/host/overview', {
      headers: { Authorization: `Bearer ${hostToken}` }
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        onlinePlayersCache = Array.isArray(data.players) ? data.players : [];
        hostActivityCache = Array.isArray(data.activity) ? data.activity : [];
        renderHostStudents();
        renderHostActivity();
      })
      .catch(() => {});
  }

  async function tryVerifySavedHostToken() {
    if (!hostToken) {
      if (wantsHost) {
        setAvatarModalOpen(false);
        setHostLoginOpen(true);
      }
      return;
    }
    try {
      const res = await fetch('/api/host/verify', {
        headers: { Authorization: `Bearer ${hostToken}` }
      });
      if (res.ok) {
        applyVerifiedHostUI();
      } else {
        hostToken = '';
        localStorage.removeItem('2am_host_token');
        if (wantsHost) {
          setAvatarModalOpen(false);
          setHostLoginOpen(true);
        }
      }
    } catch (_e) {
      if (wantsHost) setHostLoginOpen(true);
    }
  }

  hostLoginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const passcode = hostPasscodeInput.value.trim();
    if (!passcode) return;
    hostLoginError.classList.add('hidden');
    try {
      const res = await fetch('/api/host/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode })
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        hostLoginError.textContent = data.error || 'Wrong owner passcode.';
        hostLoginError.classList.remove('hidden');
        return;
      }
      hostToken = data.token;
      localStorage.setItem('2am_host_token', hostToken);
      applyVerifiedHostUI();
      showToast('Welcome back, Gouri! Owner mode unlocked 👑');
    } catch (_err) {
      hostLoginError.textContent = 'Could not reach server.';
      hostLoginError.classList.remove('hidden');
    }
  });

  btnHostLoginClose.addEventListener('click', () => setHostLoginOpen(false));

  // Secret keyboard shortcut (Ctrl+Shift+H) for Gauri to open Owner login anytime
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'h') {
      e.preventDefault();
      if (isHostMode) setHostOpen(hostPanel.classList.contains('collapsed'));
      else setHostLoginOpen(true);
    }
  });

  textInputs.forEach((el) => {
    el.addEventListener('focus', () => {
      if (game.input && game.input.keyboard) {
        game.input.keyboard.enabled = false;
      }
    });
    el.addEventListener('blur', () => {
      if (game.input && game.input.keyboard && avatarModal.classList.contains('hidden')) {
        game.input.keyboard.enabled = true;
      }
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') el.blur();
    });
  });

  // Guests always see the Avatar Creator; Owner mode only unlocks after server passcode check!
  if (!wantsHost && !hostToken) {
    setAvatarModalOpen(true);
  }
  tryVerifySavedHostToken();

  function showToast(message) {
    tierToast.textContent = message;
    tierToast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      tierToast.classList.add('hidden');
    }, 3400);
  }

  function appendChatLine(sender, text, isSystem = false) {
    const row = document.createElement('div');
    row.className = isSystem ? 'chat-line system' : 'chat-line';
    if (isSystem) {
      row.textContent = text;
    } else {
      const nameEl = document.createElement('span');
      nameEl.className = 'sender';
      nameEl.textContent = `${sender}:`;
      row.appendChild(nameEl);
      row.appendChild(document.createTextNode(text));
    }
    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  appendChatLine('', 'Welcome to 2 A.M.! Log study tasks to earn ☕ badges & unlock membership tiers.', true);

  // ---------------------------------------------------------------------------
  // Phase 3: Tasks, Coffee Badges & Membership Tiers Rendering + API
  // ---------------------------------------------------------------------------
  function renderCafeState(state) {
    cafeState = state;
    window.CAFE_STATE = state;
    game.registry.set('welcomeCoffeeClaimed', state.claimedWelcomeCoffee);

    const coffees = state.totalCoffees;
    const balance = state.coffeeBalance ?? coffees;
    const tier = state.tier;
    const nextTier = state.nextTier;

    hudTierBadge.textContent = tier.badge;
    hudTierName.textContent = tier.name;
    hudCoffeeCount.textContent = String(coffees);
    hudBalanceCount.textContent = String(balance);

    if (window.CAFE_SCENE && window.CAFE_SCENE.syncDeskVisuals) {
      window.CAFE_SCENE.syncDeskVisuals(state);
      window.CAFE_SCENE.syncDeskNotes(state.notes || []);
      if (window.CAFE_SCENE.syncFriendBuddies) {
        window.CAFE_SCENE.syncFriendBuddies(state.friendAvatars || []);
      }
      if (window.CAFE_SCENE.updateBigScreen) {
        window.CAFE_SCENE.updateBigScreen(state.bigScreen, state.leaderboards);
      }
    }
    syncDynamicTopics(state);
    syncHostScreenUI(state.bigScreen);
    renderShopPanel(state);
    renderNotesPanel(state);
    renderRanksPanel(state);

    tierIcon.textContent = tier.badge;
    tierTitle.textContent = tier.name;
    tierSub.textContent = `${coffees} coffee badge${coffees === 1 ? '' : 's'} earned`;
    coffeeTotal.textContent = String(coffees);

    if (nextTier) {
      const span = nextTier.minCoffees - tier.minCoffees;
      const into = coffees - tier.minCoffees;
      const pct = Math.min(100, Math.max(0, Math.round((into / span) * 100)));
      tierProgressFill.style.width = `${pct}%`;
      const remaining = nextTier.minCoffees - coffees;
      tierNextLabel.textContent = `${remaining} ☕ more to unlock ${nextTier.badge} ${nextTier.name}`;
    } else {
      tierProgressFill.style.width = '100%';
      tierNextLabel.textContent = 'Max tier unlocked — 2 A.M. Legend!';
    }

    tierLadder.innerHTML = '';
    (state.tiers || []).forEach((t) => {
      const chip = document.createElement('span');
      const unlocked = coffees >= t.minCoffees;
      chip.className = unlocked ? 'tier-chip unlocked' : 'tier-chip';
      chip.textContent = `${t.badge} ${t.minCoffees}☕`;
      chip.title = `${t.name} (${t.minCoffees}+ coffees)`;
      tierLadder.appendChild(chip);
    });

    welcomeBanner.classList.toggle('hidden', Boolean(state.claimedWelcomeCoffee));

    // Render filtered tasks (pending first, then completed)
    const filtered = (state.tasks || []).filter(
      (t) => activeTopicFilter === 'All' || t.topic === activeTopicFilter
    );
    const sorted = [
      ...filtered.filter((t) => !t.completed),
      ...filtered.filter((t) => t.completed)
    ];

    taskList.innerHTML = '';
    if (sorted.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'empty-tasks';
      empty.textContent = 'No study tasks here yet — add one above!';
      taskList.appendChild(empty);
      return;
    }

    sorted.forEach((task) => {
      const li = document.createElement('li');
      li.className = task.completed ? 'task-item done' : 'task-item';

      const main = document.createElement('div');
      main.className = 'task-main';

      const tag = document.createElement('span');
      tag.className = 'topic-tag';
      tag.dataset.topic = task.topic;
      tag.textContent = task.topic;

      const text = document.createElement('span');
      text.className = 'task-text';
      text.textContent = task.title;
      text.title = task.title;

      main.appendChild(tag);
      main.appendChild(text);

      const actions = document.createElement('div');
      actions.className = 'task-actions';

      if (!task.completed) {
        const doneBtn = document.createElement('button');
        doneBtn.type = 'button';
        doneBtn.className = 'btn-done';
        doneBtn.textContent = 'Done +1☕';
        doneBtn.addEventListener('click', () => completeTask(task.id));
        actions.appendChild(doneBtn);
      } else {
        const earned = document.createElement('span');
        earned.className = 'earned-tag';
        earned.textContent = '☕+1';
        actions.appendChild(earned);
      }

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn-del';
      delBtn.textContent = '×';
      delBtn.title = 'Remove task';
      delBtn.addEventListener('click', () => deleteTask(task.id));
      actions.appendChild(delBtn);

      li.appendChild(main);
      li.appendChild(actions);
      taskList.appendChild(li);
    });
  }

  async function fetchState() {
    try {
      const res = await fetch('/api/state');
      if (!res.ok) return;
      const state = await res.json();
      renderCafeState(state);
    } catch (err) {
      console.warn('[API] Could not load state:', err);
    }
  }

  async function claimWelcomeCoffee(fromCounter = false) {
    if (cafeState && cafeState.claimedWelcomeCoffee) {
      if (fromCounter && window.CAFE_SCENE) {
        window.CAFE_SCENE.showSpeechBubble('Counter is open! Finish a task for another ☕');
      }
      return;
    }
    try {
      const res = await fetch('/api/welcome-coffee', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentName: currentProfile.name })
      });
      const data = await res.json();
      if (data.state) {
        renderCafeState(data.state);
      }
      if (data.newlyAwarded) {
        if (window.CAFE_SCENE) {
          window.CAFE_SCENE.celebrateCoffee('+1 ☕ Welcome Badge!');
          window.CAFE_SCENE.showSpeechBubble("First coffee badge earned! Let's study ☕");
        }
        appendChatLine('', 'Gouri awarded your 1st Coffee Badge (+1 ☕)!', true);
        window.CafeAudio?.playYay?.();
        if (data.unlockedTier) {
          showToast(`Tier Unlocked: ${data.unlockedTier.badge} ${data.unlockedTier.name}!`);
        }
      }
    } catch (err) {
      console.warn('[API] Welcome coffee failed:', err);
    }
  }

  async function completeTask(id) {
    try {
      const res = await fetch(`/api/tasks/${encodeURIComponent(id)}/complete`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentName: currentProfile.name })
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.state) renderCafeState(data.state);
      if (data.newlyAwarded) {
        window.CafeAudio?.playYay?.();
        if (window.CAFE_SCENE) {
          window.CAFE_SCENE.celebrateCoffee('+1 ☕ Earned!');
        }
        if (data.unlockedTier) {
          showToast(`Tier Unlocked: ${data.unlockedTier.badge} ${data.unlockedTier.name}!`);
          if (window.CAFE_SCENE) {
            window.CAFE_SCENE.showSpeechBubble(
              `Reached ${data.unlockedTier.name} ${data.unlockedTier.badge}!`
            );
          }
          appendChatLine('', `Membership tier unlocked: ${data.unlockedTier.badge} ${data.unlockedTier.name}!`, true);
        }
      }
    } catch (err) {
      console.warn('[API] Complete task failed:', err);
    }
  }

  async function deleteTask(id) {
    try {
      const res = await fetch(`/api/tasks/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (!res.ok) return;
      const data = await res.json();
      if (data.state) renderCafeState(data.state);
    } catch (err) {
      console.warn('[API] Delete task failed:', err);
    }
  }

  taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = taskTitle.value.trim();
    if (!title) return;
    const topic = taskTopic.value;
    taskTitle.value = '';
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, topic })
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.state) renderCafeState(data.state);
    } catch (err) {
      console.warn('[API] Add task failed:', err);
    }
  });

  topicFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-topic]');
    if (!btn) return;
    activeTopicFilter = btn.dataset.topic;
    topicFilters.querySelectorAll('button').forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
    if (cafeState) renderCafeState(cafeState);
  });

  btnClaimWelcome.addEventListener('click', () => claimWelcomeCoffee(false));

  // ---------------------------------------------------------------------------
  // Phase 4: Desk Ownership & Decoration Shop Rendering + API
  // ---------------------------------------------------------------------------
  function renderShopPanel(state) {
    const balance = state.coffeeBalance ?? 0;
    const catalog = state.decorCatalog || [];
    const unlocked = state.unlockedDecor || [];
    const placed = state.placedDecor || [null, null, null];

    shopBalance.textContent = `${balance} ☕`;
    shopTotal.textContent = `${state.totalCoffees} ☕`;
    ownedDeskLabel.textContent = state.ownedDesk || 'None yet (free to claim!)';
    btnGotoDesk.disabled = !state.ownedDesk;

    // Populate desk selector options once or keep current selection synced
    const desks = state.desks || [];
    if (deskSelect.options.length !== desks.length) {
      deskSelect.innerHTML = '';
      desks.forEach((name) => {
        const opt = document.createElement('option');
        opt.value = name;
        opt.textContent = name;
        deskSelect.appendChild(opt);
      });
    }
    if (state.ownedDesk) {
      deskSelect.value = state.ownedDesk;
    }

    // Render 3 desk decoration slots
    deskSlotsBar.innerHTML = '';
    for (let i = 0; i < 3; i++) {
      const slotItemId = placed[i];
      const item = catalog.find((d) => d.id === slotItemId);
      const chip = document.createElement('div');
      chip.className = item ? 'desk-slot-chip filled' : 'desk-slot-chip';

      const label = document.createElement('span');
      label.textContent = item ? item.name.split(' ')[0] : `Slot ${i + 1}`;
      label.title = item ? item.name : `Empty slot ${i + 1}`;
      chip.appendChild(label);

      if (item) {
        const rm = document.createElement('button');
        rm.type = 'button';
        rm.textContent = '×';
        rm.title = `Remove ${item.name} from Slot ${i + 1}`;
        rm.addEventListener('click', () => equipDecor(null, i));
        chip.appendChild(rm);
      }
      deskSlotsBar.appendChild(chip);
    }

    // Render shop items
    shopList.innerHTML = '';
    catalog.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'shop-item';

      const icon = document.createElement('div');
      icon.className = 'decor-icon';
      icon.style.backgroundPosition = `${-item.frame * 32}px 0px`;

      const info = document.createElement('div');
      info.className = 'shop-item-info';

      const nameEl = document.createElement('div');
      nameEl.className = 'shop-item-name';
      nameEl.textContent = item.name;

      const descEl = document.createElement('div');
      descEl.className = 'shop-item-desc';
      descEl.textContent = item.description;

      info.appendChild(nameEl);
      info.appendChild(descEl);

      const isOwned = unlocked.includes(item.id);
      const slotIdx = placed.indexOf(item.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'shop-item-btn';

      if (!isOwned) {
        btn.textContent = `Buy ${item.cost}☕`;
        btn.disabled = balance < item.cost;
        btn.addEventListener('click', () => buyDecor(item.id));
      } else if (slotIdx !== -1) {
        btn.textContent = `Slot ${slotIdx + 1} ×`;
        btn.classList.add('remove');
        btn.addEventListener('click', () => equipDecor(null, slotIdx));
      } else {
        btn.textContent = 'Place';
        btn.classList.add('secondary');
        btn.addEventListener('click', () => equipDecor(item.id));
      }

      li.appendChild(icon);
      li.appendChild(info);
      li.appendChild(btn);
      shopList.appendChild(li);
    });
  }

  async function claimDesk(deskName) {
    try {
      const res = await fetch('/api/desk/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deskName })
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Could not claim desk.');
        return;
      }
      if (data.state) renderCafeState(data.state);
      showToast(`Claimed ${deskName} as your personal desk!`);
      if (window.CAFE_SCENE) {
        window.CAFE_SCENE.showSpeechBubble(`Claimed ${deskName}!`);
      }
    } catch (err) {
      console.warn('[API] Claim desk failed:', err);
    }
  }

  async function buyDecor(itemId) {
    try {
      const res = await fetch('/api/shop/buy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId })
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Purchase failed.');
        return;
      }
      if (data.state) renderCafeState(data.state);
      const itemName = data.item?.name || 'Decoration';
      showToast(`Bought ${itemName}!`);
      if (window.CAFE_SCENE) {
        window.CAFE_SCENE.playCoffeeChime();
        if (!data.state?.ownedDesk) {
          window.CAFE_SCENE.showSpeechBubble('Claim a desk above to display your decor!');
        } else {
          window.CAFE_SCENE.showSpeechBubble(`Placed ${itemName} on my desk!`);
        }
      }
    } catch (err) {
      console.warn('[API] Buy decor failed:', err);
    }
  }

  async function equipDecor(itemId, slot) {
    try {
      const res = await fetch('/api/desk/equip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId, slot })
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Could not update desk decor.');
        return;
      }
      if (data.state) {
        renderCafeState(data.state);
        window.CAFE_NET?.emitDeskSync?.(data.state.ownedDesk, data.state.placedDecor);
      }
      if (itemId && !data.state?.ownedDesk) {
        showToast('Claim a personal desk first to see it in the cafe!');
      }
    } catch (err) {
      console.warn('[API] Equip decor failed:', err);
    }
  }

  btnClaimDesk.addEventListener('click', () => claimDesk(deskSelect.value));
  btnGotoDesk.addEventListener('click', () => {
    if (cafeState?.ownedDesk && window.CAFE_SCENE) {
      window.CAFE_SCENE.walkToDesk(cafeState.ownedDesk);
    }
  });

  // ---------------------------------------------------------------------------
  // Phase 7: Desk Note Sharing Rendering + API
  // ---------------------------------------------------------------------------
  function renderNotesPanel(state) {
    const desks = state.desks || [];
    const notes = state.notes || [];
    const count = isHostMode ? notes.length : (state.notesCount ?? notes.length);
    hudNotesCount.textContent = String(count);

    if (notesPanelTitle) {
      notesPanelTitle.textContent = isHostMode ? 'Sticky Notes (Gouri Only) 💌' : 'Sticky Note for Gouri 💌';
    }
    if (notesGuestHint) notesGuestHint.classList.toggle('hidden', isHostMode);
    if (notesHostSection) notesHostSection.classList.toggle('hidden', !isHostMode);

    if (noteDesk.options.length !== desks.length) {
      noteDesk.innerHTML = '';
      noteFilterDesk.innerHTML = '<option value="All">All Desks</option>';
      desks.forEach((name) => {
        const opt1 = document.createElement('option');
        opt1.value = name;
        opt1.textContent = name;
        noteDesk.appendChild(opt1);

        const opt2 = document.createElement('option');
        opt2.value = name;
        opt2.textContent = name;
        noteFilterDesk.appendChild(opt2);
      });
      if (state.ownedDesk) noteDesk.value = state.ownedDesk;
    }

    if (!isHostMode) {
      renderHostNotes();
      return;
    }

    const filter = noteFilterDesk.value || 'All';
    const visibleNotes = notes.filter((n) => filter === 'All' || n.deskName === filter);

    notesList.innerHTML = '';
    if (visibleNotes.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'empty-tasks';
      empty.textContent = 'No sticky notes submitted yet!';
      notesList.appendChild(empty);
      renderHostNotes();
      return;
    }

    visibleNotes.forEach((note) => {
      const li = document.createElement('li');
      li.className = 'note-card';

      const top = document.createElement('div');
      top.className = 'note-card-top';

      const left = document.createElement('div');
      left.className = 'task-main';
      const tag = document.createElement('span');
      tag.className = 'topic-tag';
      tag.dataset.topic = note.topic;
      tag.textContent = note.topic;
      const titleEl = document.createElement('span');
      titleEl.className = 'note-card-title';
      titleEl.textContent = note.title;
      left.appendChild(tag);
      left.appendChild(titleEl);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn-del';
      delBtn.textContent = '×';
      delBtn.title = 'Remove note';
      delBtn.addEventListener('click', () => deleteNote(note.id));

      top.appendChild(left);
      top.appendChild(delBtn);

      const meta = document.createElement('div');
      meta.className = 'note-card-meta';
      meta.textContent = `📍 ${note.deskName} • by ${note.author}`;

      const body = document.createElement('div');
      body.className = 'note-card-body';
      body.textContent = note.content;

      const actions = document.createElement('div');
      actions.className = 'host-actions-row';
      const showBtn = document.createElement('button');
      showBtn.type = 'button';
      showBtn.className = 'host-mini-btn screen';
      showBtn.textContent = 'Show on Screen 📺';
      showBtn.addEventListener('click', () => {
        updateBigScreenOnServer({
          mode: 'message',
          leaderboardTab: hostScreenTab.value,
          message: `💌 ${note.author}: ${note.title} — ${note.content.slice(0, 90)}`
        });
        showToast('Displayed sticky note on Big 3D Screen!');
      });
      actions.appendChild(showBtn);

      li.appendChild(top);
      li.appendChild(meta);
      li.appendChild(body);
      li.appendChild(actions);
      notesList.appendChild(li);
    });
    renderHostNotes();
  }

  async function deleteNote(id) {
    if (!isHostMode || !hostToken) {
      showToast('Only Gouri (Host) can remove sticky notes.');
      return;
    }
    try {
      const res = await fetch(`/api/notes/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${hostToken}` }
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.state) {
        cafeState = data.state;
        renderNotesPanel(cafeState);
      }
      window.CafeAudio?.playPaperTurn?.();
    } catch (err) {
      console.warn('[API] Delete note failed:', err);
    }
  }

  noteForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();
    if (!title || !content) return;

    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deskName: noteDesk.value,
          author: currentProfile.name,
          topic: noteTopic.value,
          title,
          content
        })
      });
      if (!res.ok) return;
      noteTitle.value = '';
      noteContent.value = '';
      window.CafeAudio?.playWriting?.();
      const data = await res.json();
      if (data.state && isHostMode) renderCafeState(data.state);
      showToast('Sent sticky note to Gouri! 💌');
    } catch (err) {
      console.warn('[API] Add note failed:', err);
    }
  });

  noteFilterDesk.addEventListener('change', () => {
    if (cafeState) renderNotesPanel(cafeState);
  });

  // ---------------------------------------------------------------------------
  // Phase 8: Leaderboards Rendering + Mentor / Project APIs
  // ---------------------------------------------------------------------------
  function medalFor(index) {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `#${index + 1}`;
  }

  function renderRanksPanel(state) {
    const lb = state?.leaderboards;
    if (!lb) return;

    mentorForm.classList.toggle('hidden', activeRankTab !== 'mentors');
    projectForm.classList.toggle('hidden', activeRankTab !== 'projects');
    ranksList.innerHTML = '';

    if (activeRankTab === 'students') {
      const rows = lb.students || [];
      if (rows.length === 0) {
        ranksList.innerHTML = '<li class="empty-tasks">Complete tasks to appear on the board!</li>';
        return;
      }
      rows.forEach((s, idx) => {
        const li = document.createElement('li');
        li.className = `rank-row${idx < 3 ? ` top${idx + 1}` : ''}`;
        li.innerHTML = `
          <span class="rank-pos">${medalFor(idx)}</span>
          <div class="rank-info">
            <div class="rank-name">${s.tier?.badge || '🌙'} ${escapeHtml(s.name)}</div>
            <div class="rank-sub">${escapeHtml(s.tier?.name || 'Night Owl')} • ${s.tasksDone} tasks</div>
          </div>
          <span class="rank-score">☕ ${s.coffees}</span>
        `;
        ranksList.appendChild(li);
      });
    } else if (activeRankTab === 'topics') {
      const rows = lb.topics || [];
      const resources = state.topicResources || {};
      const maxScore = Math.max(1, ...rows.map((r) => r.score));
      rows.forEach((t, idx) => {
        const pct = Math.round((t.score / maxScore) * 100);
        const resInfo = resources[t.topic];
        const resLinkHtml = resInfo?.resourceUrl
          ? `<a class="resource-link" href="${escapeHtml(resInfo.resourceUrl)}" target="_blank" rel="noopener">▶ ${escapeHtml(resInfo.resourceName)} (long-form, no shorts)</a>`
          : '';
        const li = document.createElement('li');
        li.className = `rank-row${idx < 3 ? ` top${idx + 1}` : ''}`;
        li.innerHTML = `
          <span class="rank-pos">${medalFor(idx)}</span>
          <div class="rank-info">
            <div class="rank-name">${escapeHtml(t.topic)}</div>
            <div class="rank-sub">${t.tasksDone}/${t.tasksTotal} tasks • ${t.notesCount} notes</div>
            ${resInfo?.note ? `<div class="rank-sub">${escapeHtml(resInfo.note)}</div>` : ''}
            ${resLinkHtml}
            <div class="topic-bar-track"><div class="topic-bar-fill" style="width:${pct}%"></div></div>
          </div>
          <span class="rank-score">${t.score} pts</span>
        `;
        ranksList.appendChild(li);
      });
    } else if (activeRankTab === 'mentors') {
      const rows = lb.mentors || [];
      rows.forEach((m, idx) => {
        const li = document.createElement('li');
        li.className = `rank-row${idx < 3 ? ` top${idx + 1}` : ''}`;

        const pos = document.createElement('span');
        pos.className = 'rank-pos';
        pos.textContent = medalFor(idx);

        const info = document.createElement('div');
        info.className = 'rank-info';
        info.innerHTML = `
          <div class="rank-name">${escapeHtml(m.name)}</div>
          <div class="rank-sub">${escapeHtml(m.topic)} • added by ${escapeHtml(m.addedBy || 'Gauri')}</div>
        `;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-upvote';
        btn.textContent = `▲ ${m.votes || 0}`;
        btn.addEventListener('click', () => upvoteItem(`/api/mentors/${encodeURIComponent(m.id)}/upvote`));

        li.appendChild(pos);
        li.appendChild(info);
        li.appendChild(btn);
        ranksList.appendChild(li);
      });
    } else if (activeRankTab === 'projects') {
      const rows = lb.projects || [];
      rows.forEach((p, idx) => {
        const li = document.createElement('li');
        li.className = `rank-row${idx < 3 ? ` top${idx + 1}` : ''}`;

        const pos = document.createElement('span');
        pos.className = 'rank-pos';
        pos.textContent = medalFor(idx);

        const info = document.createElement('div');
        info.className = 'rank-info';
        info.innerHTML = `
          <div class="rank-name">${escapeHtml(p.name)}</div>
          <div class="rank-sub">${escapeHtml(p.stack)} • by ${escapeHtml(p.author || 'Gauri')}</div>
        `;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-upvote';
        btn.textContent = `★ ${p.votes || 0}`;
        btn.addEventListener('click', () => upvoteItem(`/api/projects/${encodeURIComponent(p.id)}/upvote`));

        li.appendChild(pos);
        li.appendChild(info);
        li.appendChild(btn);
        ranksList.appendChild(li);
      });
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  async function upvoteItem(url) {
    try {
      const res = await fetch(url, { method: 'POST' });
      if (!res.ok) return;
      const data = await res.json();
      if (data.state) renderCafeState(data.state);
    } catch (err) {
      console.warn('[API] Upvote failed:', err);
    }
  }

  ranksTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-tab]');
    if (!btn) return;
    activeRankTab = btn.dataset.tab;
    ranksTabs.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
    if (cafeState) renderRanksPanel(cafeState);
  });

  mentorForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = mentorName.value.trim();
    if (!name) return;
    mentorName.value = '';
    try {
      const res = await fetch('/api/mentors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, topic: mentorTopic.value, addedBy: currentProfile.name })
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.state) renderCafeState(data.state);
      showToast(`Added ${name} to Mentors leaderboard!`);
    } catch (err) {
      console.warn('[API] Add mentor failed:', err);
    }
  });

  projectForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = projectName.value.trim();
    if (!name) return;
    const stack = projectStack.value.trim();
    projectName.value = '';
    projectStack.value = '';
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, stack, author: currentProfile.name })
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.state) renderCafeState(data.state);
      showToast(`Added ${name} to Projects leaderboard!`);
    } catch (err) {
      console.warn('[API] Add project failed:', err);
    }
  });

  // ---------------------------------------------------------------------------
  // Toolbar Panel Toggles
  // ---------------------------------------------------------------------------
  // ---------------------------------------------------------------------------
  // Dynamic CS Engineering Topics & Owner Host Dashboard Helpers
  // ---------------------------------------------------------------------------
  function syncDynamicTopics(state) {
    const topics = state.topics || [];
    const resources = state.topicResources || {};
    if (!topics.length) return;

    [taskTopic, noteTopic, mentorTopic].forEach((sel) => {
      if (!sel || sel.options.length === topics.length) return;
      sel.innerHTML = '';
      topics.forEach((t) => {
        const opt = document.createElement('option');
        opt.value = t;
        opt.textContent = t;
        sel.appendChild(opt);
      });
    });

    if (topicFilters.children.length !== topics.length + 1) {
      topicFilters.innerHTML = '';
      const allBtn = document.createElement('button');
      allBtn.type = 'button';
      allBtn.dataset.topic = 'All';
      allBtn.textContent = 'All';
      allBtn.classList.toggle('active', activeTopicFilter === 'All');
      topicFilters.appendChild(allBtn);

      topics.forEach((t) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.topic = t;
        b.textContent = resources[t]?.short || t;
        b.title = resources[t]?.note ? `${t}: ${resources[t].note}` : t;
        b.classList.toggle('active', activeTopicFilter === t);
        topicFilters.appendChild(b);
      });
    }
  }

  function syncHostScreenUI(bs) {
    if (!bs) return;
    btnScreenMsg.classList.toggle('active', bs.mode !== 'leaderboard');
    btnScreenLb.classList.toggle('active', bs.mode === 'leaderboard');
    if (bs.leaderboardTab) hostScreenTab.value = bs.leaderboardTab;
    if (document.activeElement !== hostScreenInput && bs.message) {
      hostScreenInput.value = bs.message;
    }
  }

  function renderHostNotes() {
    if (!hostNotesList) return;
    hostNotesList.innerHTML = '';
    const notes = cafeState?.notes || [];
    if (!notes.length) {
      hostNotesList.innerHTML = '<li class="empty-tasks">No sticky notes yet.</li>';
      return;
    }
    notes.slice(0, 12).forEach((note) => {
      const li = document.createElement('li');
      li.className = 'host-student-row';
      li.innerHTML = `
        <div><strong>${escapeHtml(note.author)}</strong> • <span class="rank-sub">${escapeHtml(note.deskName)} (${escapeHtml(note.topic)})</span></div>
        <div class="rank-sub"><strong>${escapeHtml(note.title)}:</strong> ${escapeHtml(note.content)}</div>
      `;
      const actions = document.createElement('div');
      actions.className = 'host-actions-row';

      const showBtn = document.createElement('button');
      showBtn.type = 'button';
      showBtn.className = 'host-mini-btn screen';
      showBtn.textContent = 'Show on Screen';
      showBtn.addEventListener('click', () => {
        updateBigScreenOnServer({
          mode: 'message',
          leaderboardTab: hostScreenTab.value,
          message: `💌 ${note.author}: ${note.title} — ${note.content.slice(0, 90)}`
        });
        showToast('Displayed sticky note on Big 3D Screen!');
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'host-mini-btn danger';
      delBtn.textContent = 'Remove';
      delBtn.addEventListener('click', () => deleteNote(note.id));

      actions.appendChild(showBtn);
      actions.appendChild(delBtn);
      li.appendChild(actions);
      hostNotesList.appendChild(li);
    });
  }

  async function removePlayerAsHost(targetId, targetName) {
    if (!isHostMode || !hostToken) return;
    try {
      const res = await fetch('/api/host/remove-player', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${hostToken}`
        },
        body: JSON.stringify({ targetId })
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Could not remove student.');
        return;
      }
      showToast(`Removed ${targetName} from the cafe.`);
    } catch (_e) {
      showToast('Could not reach server.');
    }
  }

  function renderHostStudents() {
    if (!hostStudentsList) return;
    hostStudentsList.innerHTML = '';
    if (!onlinePlayersCache.length) {
      hostStudentsList.innerHTML = '<li class="empty-tasks">No other students connected yet. Share your link!</li>';
      return;
    }
    onlinePlayersCache.forEach((p) => {
      const li = document.createElement('li');
      li.className = 'host-student-row';
      const status = p.isSitting
        ? `Sitting at ${p.activeDeskName || 'table'}`
        : p.isMoving ? 'Walking around cafe' : 'Idle in cafe';
      const modeInfo = [p.branch, p.mode, p.topic].filter(Boolean).join(' • ');
      const typing = typingBySocket.get(p.id) || p.typingDraft || '';
      li.innerHTML = `
        <div><strong>${escapeHtml(p.name)}${p.isHost ? ' 👑' : ''}</strong> — <span class="rank-sub">${escapeHtml(status)}</span></div>
        ${modeInfo ? `<div class="rank-sub">${escapeHtml(modeInfo)}</div>` : ''}
        ${typing ? `<div class="host-typing-line">⌨️ Typing: "${escapeHtml(typing)}"</div>` : ''}
      `;
      if (!p.isHost && p.id !== mySocketId) {
        const actions = document.createElement('div');
        actions.className = 'host-actions-row';
        const kickBtn = document.createElement('button');
        kickBtn.type = 'button';
        kickBtn.className = 'host-mini-btn danger';
        kickBtn.textContent = 'Remove';
        kickBtn.addEventListener('click', () => removePlayerAsHost(p.id, p.name));
        actions.appendChild(kickBtn);
        li.appendChild(actions);
      }
      hostStudentsList.appendChild(li);
    });
  }

  function renderHostActivity() {
    if (!hostActivityList) return;
    hostActivityList.innerHTML = '';
    if (!hostActivityCache.length) {
      hostActivityList.innerHTML = '<li class="empty-tasks">Activity will appear here live.</li>';
      return;
    }
    hostActivityCache.slice(0, 18).forEach((entry) => {
      const li = document.createElement('li');
      li.className = 'host-activity-item';
      const timeStr = new Date(entry.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      li.textContent = `[${timeStr}] ${entry.text}`;
      hostActivityList.appendChild(li);
    });
  }

  async function updateBigScreenOnServer(payload) {
    if (!isHostMode || !hostToken) {
      showToast('Only Gouri (Owner) can update the Big Screen.');
      return;
    }
    try {
      const res = await fetch('/api/screen', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${hostToken}`
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.state) {
        cafeState = data.state;
        window.CAFE_STATE = data.state;
        syncHostScreenUI(data.bigScreen);
        if (window.CAFE_SCENE?.updateBigScreen) {
          window.CAFE_SCENE.updateBigScreen(data.bigScreen, data.state.leaderboards);
        }
      }
    } catch (err) {
      console.warn('[API] Big screen update failed:', err);
    }
  }

  btnScreenMsg.addEventListener('click', () => {
    updateBigScreenOnServer({
      mode: 'message',
      leaderboardTab: hostScreenTab.value,
      message: hostScreenInput.value.trim() || 'Welcome to 2 A.M. Cafe! ☕'
    });
  });

  btnScreenLb.addEventListener('click', () => {
    updateBigScreenOnServer({
      mode: 'leaderboard',
      leaderboardTab: hostScreenTab.value,
      message: hostScreenInput.value.trim()
    });
  });

  btnScreenSend.addEventListener('click', () => {
    const msg = hostScreenInput.value.trim();
    if (!msg) return;
    updateBigScreenOnServer({ mode: 'message', leaderboardTab: hostScreenTab.value, message: msg });
    showToast('Updated the Big 3D Screen!');
  });

  hostScreenTab.addEventListener('change', () => {
    updateBigScreenOnServer({
      mode: 'leaderboard',
      leaderboardTab: hostScreenTab.value,
      message: hostScreenInput.value.trim()
    });
  });

  function setHostOpen(open) {
    hostPanel.classList.toggle('collapsed', !open);
    btnHostToggle.setAttribute('aria-expanded', String(open));
    btnHostToggle.classList.toggle('active', open);
    if (open) {
      setTasksOpen(false);
      setShopOpen(false);
      setNotesOpen(false);
      setRanksOpen(false);
      renderHostStudents();
      renderHostNotes();
      renderHostActivity();
    }
  }

  function setTasksOpen(open) {
    tasksPanel.classList.toggle('collapsed', !open);
    btnTasksToggle.setAttribute('aria-expanded', String(open));
    btnTasksToggle.classList.toggle('active', open);
    if (open) {
      setShopOpen(false);
      setNotesOpen(false);
      setRanksOpen(false);
      setHostOpen(false);
    }
    if (!open && textInputs.includes(document.activeElement)) {
      document.activeElement.blur();
    }
  }

  function setShopOpen(open) {
    shopPanel.classList.toggle('collapsed', !open);
    btnShopToggle.setAttribute('aria-expanded', String(open));
    btnShopToggle.classList.toggle('active', open);
    if (open) {
      setTasksOpen(false);
      setNotesOpen(false);
      setRanksOpen(false);
      setHostOpen(false);
    }
    if (!open && document.activeElement === deskSelect) {
      deskSelect.blur();
    }
  }

  function setNotesOpen(open) {
    notesPanel.classList.toggle('collapsed', !open);
    btnNotesToggle.setAttribute('aria-expanded', String(open));
    btnNotesToggle.classList.toggle('active', open);
    if (open) {
      setTasksOpen(false);
      setShopOpen(false);
      setRanksOpen(false);
      setHostOpen(false);
    }
    if (!open && [noteTitle, noteContent].includes(document.activeElement)) {
      document.activeElement.blur();
    }
  }

  function setRanksOpen(open) {
    ranksPanel.classList.toggle('collapsed', !open);
    btnRanksToggle.setAttribute('aria-expanded', String(open));
    btnRanksToggle.classList.toggle('active', open);
    if (open) {
      setTasksOpen(false);
      setShopOpen(false);
      setNotesOpen(false);
      setHostOpen(false);
    }
    if (!open && [mentorName, projectName, projectStack].includes(document.activeElement)) {
      document.activeElement.blur();
    }
  }

  function setChatOpen(open) {
    chatPanel.classList.toggle('collapsed', !open);
    btnChatToggle.setAttribute('aria-expanded', String(open));
    btnChatToggle.classList.toggle('active', open);
    if (!open && document.activeElement === chatInput) {
      chatInput.blur();
    }
  }

  btnTasksToggle.addEventListener('click', () => {
    setTasksOpen(tasksPanel.classList.contains('collapsed'));
  });
  btnTasksMin.addEventListener('click', () => setTasksOpen(false));

  btnShopToggle.addEventListener('click', () => {
    setShopOpen(shopPanel.classList.contains('collapsed'));
  });
  btnShopMin.addEventListener('click', () => setShopOpen(false));

  btnNotesToggle.addEventListener('click', () => {
    setNotesOpen(notesPanel.classList.contains('collapsed'));
  });
  btnNotesMin.addEventListener('click', () => setNotesOpen(false));

  btnRanksToggle.addEventListener('click', () => {
    setRanksOpen(ranksPanel.classList.contains('collapsed'));
  });
  btnRanksMin.addEventListener('click', () => setRanksOpen(false));

  btnHostToggle.addEventListener('click', () => {
    setHostOpen(hostPanel.classList.contains('collapsed'));
  });
  btnHostMin.addEventListener('click', () => setHostOpen(false));

  btnGroupStudy.addEventListener('click', () => {
    if (!window.CAFE_SCENE?.gatherGroupStudy) return;
    const active = window.CAFE_SCENE.gatherGroupStudy();
    btnGroupStudy.classList.toggle('active', active);
    btnGroupStudy.textContent = active ? 'Group LIVE 🔥' : 'Group 👥';
  });

  btnChatToggle.classList.add('active');
  btnChatToggle.addEventListener('click', () => {
    setChatOpen(chatPanel.classList.contains('collapsed'));
  });
  btnChatMin.addEventListener('click', () => setChatOpen(false));

  btnOverview.addEventListener('click', () => {
    if (!window.CAFE_SCENE) return;
    const isOverview = window.CAFE_SCENE.toggleOverviewMode();
    btnOverview.classList.toggle('active', isOverview);
    btnOverview.textContent = isOverview ? 'Follow Gouri' : 'Overview';
  });

  btnBounds.addEventListener('click', () => {
    if (!window.CAFE_SCENE) return;
    const shown = window.CAFE_SCENE.toggleBoundsOverlay();
    btnBounds.classList.toggle('active', shown);
    btnBounds.textContent = shown ? 'Hide Bounds' : 'Show Bounds';
  });

  // ---------------------------------------------------------------------------
  // Socket.IO Multiplayer & Live Chat
  // ---------------------------------------------------------------------------
  let socket = null;
  let socketConnected = false;
  let mySocketId = null;
  let hasJoined = false;

  window.CAFE_NET = {
    onSceneReady: (scene) => {
      if (socket && socketConnected && !hasJoined) {
        hasJoined = true;
        socket.emit('player:join', currentProfile);
      }
      if (pendingSnapshot) {
        scene.syncPlayersSnapshot(pendingSnapshot, mySocketId);
        pendingSnapshot = null;
      }
    },
    emitMove: (moveData) => {
      if (socket && socketConnected && hasJoined) {
        socket.emit('player:move', moveData);
      }
    },
    emitKick: (targetId) => {
      if (socket && socketConnected && hasJoined) {
        socket.emit('player:kick', { targetId });
      }
    },
    emitPondToss: (targetId) => {
      if (socket && socketConnected && hasJoined) {
        socket.emit('player:pond:toss', { targetId });
      }
    },
    emitDeskSync: (ownedDesk, placedDecor) => {
      if (socket && socketConnected && hasJoined) {
        socket.emit('player:desk:sync', { ownedDesk, placedDecor });
      }
    }
  };

  let pendingSnapshot = null;

  function applyAndBroadcastProfile() {
    const cleanName = avatarNameInput.value.trim().slice(0, 18) || 'Student';
    const cleanBranch = optBranch ? optBranch.value : 'CSE';
    const cleanMode = optMode ? optMode.value : 'Deep Study';
    const cleanTopic = optTopic ? optTopic.value : 'DSA';
    const cleanAvatar = JSON.parse(JSON.stringify(draftProfile.avatar));
    if (!isHostMode && cleanAvatar.preset === 'gauri') {
      cleanAvatar.preset = 'avatar3';
    }

    currentProfile = {
      name: cleanName,
      branch: cleanBranch,
      mode: cleanMode,
      topic: cleanTopic,
      avatar: cleanAvatar
    };
    window.CAFE_PROFILE = currentProfile;
    chatHeaderLabel.textContent = `Cafe Chat (${currentProfile.name}${isHostMode ? ' 👑' : ''})`;

    try {
      localStorage.setItem('2am_profile', JSON.stringify(currentProfile));
    } catch (_e) {
      // ignore storage errors
    }

    if (window.CAFE_SCENE) {
      window.CAFE_SCENE.applyLocalProfile(currentProfile);
    }

    if (socket && socketConnected) {
      if (!hasJoined) {
        hasJoined = true;
        socket.emit('player:join', { ...currentProfile, hostToken: isHostMode ? hostToken : '' });
      } else {
        socket.emit('player:update', currentProfile);
      }
    }

    window.CafeAudio?.playPaperTurn?.();
    setAvatarModalOpen(false);
  }

  btnAvatarEnter.addEventListener('click', applyAndBroadcastProfile);
  avatarNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyAndBroadcastProfile();
    }
  });

  chatHeaderLabel.textContent = `Cafe Chat (${currentProfile.name})`;

  if (typeof io === 'function') {
    socket = io();

    socket.on('connect', () => {
      socketConnected = true;
      mySocketId = socket.id;
      serverPill.classList.remove('offline');
      serverPill.classList.add('online');
      serverLabel.textContent = 'Server OK';

      if (window.CAFE_SCENE) {
        hasJoined = true;
        socket.emit('player:join', { ...currentProfile, hostToken: isHostMode ? hostToken : '' });
        if (isHostMode && hostToken) {
          socket.emit('host:auth', { token: hostToken });
        }
      }
    });

    socket.on('disconnect', () => {
      socketConnected = false;
      hasJoined = false;
      serverPill.classList.remove('online');
      serverPill.classList.add('offline');
      serverLabel.textContent = 'Offline';
    });

    socket.on('players:count', (count) => {
      onlineCount.textContent = String(count);
    });

    socket.on('players:snapshot', (list) => {
      onlinePlayersCache = Array.isArray(list) ? list : [];
      if (window.CAFE_SCENE) {
        window.CAFE_SCENE.syncPlayersSnapshot(list, mySocketId);
      } else {
        pendingSnapshot = list;
      }
    });

    socket.on('player:joined', (player) => {
      if (!player || player.id === mySocketId) return;
      onlinePlayersCache = [...onlinePlayersCache.filter((p) => p.id !== player.id), player];
      if (window.CAFE_SCENE) {
        window.CAFE_SCENE.addOrUpdateRemotePlayer(player);
      }
      appendChatLine('', `${player.name} entered the cafe.`, true);
    });

    socket.on('player:updated', (player) => {
      if (!player) return;
      if (player.id === mySocketId) {
        currentProfile = { name: player.name, avatar: player.avatar };
        window.CAFE_PROFILE = currentProfile;
        chatHeaderLabel.textContent = `Cafe Chat (${currentProfile.name})`;
        if (window.CAFE_SCENE) window.CAFE_SCENE.applyLocalProfile(currentProfile);
        return;
      }
      onlinePlayersCache = [...onlinePlayersCache.filter((p) => p.id !== player.id), player];
      if (window.CAFE_SCENE) {
        window.CAFE_SCENE.addOrUpdateRemotePlayer(player);
      }
    });

    socket.on('player:moved', (data) => {
      if (!data || data.id === mySocketId) return;
      if (window.CAFE_SCENE) {
        window.CAFE_SCENE.moveRemotePlayer(data);
      }
    });

    socket.on('player:left', ({ id }) => {
      onlinePlayersCache = onlinePlayersCache.filter((p) => p.id !== id);
      if (window.CAFE_SCENE) {
        window.CAFE_SCENE.removeRemotePlayer(id);
      }
    });

    socket.on('player:kicked', (event) => {
      if (window.CAFE_SCENE) {
        window.CAFE_SCENE.handleKickEvent(event, mySocketId);
      }
      if (event?.fromName && event?.targetName) {
        appendChatLine('', `${event.fromName} jokingly kicked ${event.targetName}! 💥`, true);
      }
    });

    socket.on('notes:updated', (notes) => {
      if (cafeState && isHostMode) {
        cafeState.notes = notes;
        renderNotesPanel(cafeState);
      }
      if (window.CAFE_SCENE && isHostMode) {
        window.CAFE_SCENE.syncDeskNotes(notes);
      }
    });

    socket.on('notes:count', (count) => {
      if (!isHostMode && hudNotesCount) {
        hudNotesCount.textContent = String(count);
      }
    });

    socket.on('player:desk:synced', (data) => {
      if (window.CAFE_SCENE?.syncRemoteDeskDecor) {
        window.CAFE_SCENE.syncRemoteDeskDecor(data);
      }
    });

    socket.on('player:tossed', (event) => {
      if (window.CAFE_SCENE?.handlePondTossed) {
        window.CAFE_SCENE.handlePondTossed(event, mySocketId);
      }
      if (event?.fromName && event?.targetName) {
        appendChatLine('', `${event.fromName} tossed ${event.targetName} into the koi pond! SPLASH! 💦`, true);
      }
    });

    socket.on('player:help:ping', (data) => {
      window.CafeAudio?.playHelpPing?.();
      if (data?.fromName) {
        const msg = `🙋 ${data.fromName} needs help with ${data.topic || 'studying'}!`;
        appendChatLine('', msg, true);
        showToast(msg);
      }
    });

    socket.on('menu:ordered', (data) => {
      if (data?.fromName && data?.itemName) {
        appendChatLine('', `${data.fromName} ordered ${data.itemName}! ☕🍰`, true);
      }
    });

    socket.on('toast:notice', (data) => {
      if (data?.text) showToast(data.text);
    });

    socket.on('host:removed', (data) => {
      showToast(data?.reason || 'You were removed from the cafe by Gouri.');
      appendChatLine('', data?.reason || 'You were removed from the cafe by Gouri.', true);
    });

    socket.on('leaderboards:updated', (leaderboards) => {
      if (cafeState) {
        cafeState.leaderboards = leaderboards;
        renderRanksPanel(cafeState);
        if (window.CAFE_SCENE?.updateBigScreen) {
          window.CAFE_SCENE.updateBigScreen(cafeState.bigScreen, leaderboards);
        }
      }
    });

    socket.on('screen:updated', (bigScreen) => {
      if (cafeState) {
        cafeState.bigScreen = bigScreen;
      }
      syncHostScreenUI(bigScreen);
      if (window.CAFE_SCENE?.updateBigScreen) {
        window.CAFE_SCENE.updateBigScreen(bigScreen, cafeState?.leaderboards);
      }
    });

    socket.on('host:activity:snapshot', (list) => {
      hostActivityCache = Array.isArray(list) ? list : [];
      renderHostActivity();
    });

    socket.on('host:activity', (entry) => {
      if (!entry) return;
      hostActivityCache.unshift(entry);
      if (hostActivityCache.length > 35) hostActivityCache.pop();
      renderHostActivity();
    });

    socket.on('player:typing', (data) => {
      if (!data || !data.id) return;
      typingBySocket.set(data.id, data.text || '');
      renderHostStudents();
      if (data.id !== mySocketId && window.CAFE_SCENE?.setRemoteTyping) {
        window.CAFE_SCENE.setRemoteTyping(data);
      }
    });

    socket.on('friends:updated', (friendAvatars) => {
      if (cafeState) {
        cafeState.friendAvatars = friendAvatars;
      }
      if (window.CAFE_SCENE && window.CAFE_SCENE.syncFriendBuddies) {
        window.CAFE_SCENE.syncFriendBuddies(friendAvatars);
      }
    });

    socket.on('chat:message', (msg) => {
      appendChatLine(msg.sender || 'Friend', msg.text);
      if (window.CAFE_SCENE) {
        const ownerId = msg.id && msg.id === mySocketId ? 'local' : msg.id;
        window.CAFE_SCENE.showSpeechBubble(msg.text, ownerId);
      }
    });
  } else {
    serverLabel.textContent = 'Offline';
  }

  // Broadcast live typing drafts so the Owner Host Dashboard sees what students are typing!
  chatInput.addEventListener('input', () => {
    if (socket && socketConnected) {
      socket.emit('player:typing', { text: chatInput.value });
    }
  });

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    chatInput.value = '';
    if (socket && socketConnected) {
      socket.emit('player:typing', { text: '' });
      socket.emit('chat:message', { sender: currentProfile.name, text });
    } else {
      appendChatLine(currentProfile.name, text);
      if (window.CAFE_SCENE) {
        window.CAFE_SCENE.showSpeechBubble(text, 'local');
      }
    }
  });

  btnKick.addEventListener('click', () => {
    if (window.CAFE_SCENE) {
      window.CAFE_SCENE.triggerKickOnTarget();
    }
  });

  btnNightMode.addEventListener('click', () => {
    if (!window.CAFE_SCENE || !window.CAFE_SCENE.toggleNightMode) return;
    const isNight = window.CAFE_SCENE.toggleNightMode();
    btnNightMode.classList.toggle('active', isNight);
    btnNightMode.textContent = isNight ? '2 A.M. 🌙' : 'Day ☀️';
  });

  // Official Spotify Embed Tracks (Exact links provided by Gauri!)
  const SPOTIFY_TRACKS = {
    'pied-piper': {
      title: '♪ Pied Piper — BTS',
      id: '1ZPeaPDjQOOC8hw1mNjyjF',
      url: 'https://open.spotify.com/track/1ZPeaPDjQOOC8hw1mNjyjF'
    },
    telepathy: {
      title: '♪ Telepathy — BTS',
      id: '6Fnvi5QnVkTskSzeRvvQds',
      url: 'https://open.spotify.com/track/6Fnvi5QnVkTskSzeRvvQds'
    },
    coffee: {
      title: '♪ Coffee — BTS',
      id: '4eqHEzFsCCiGALC1MHbqnU',
      url: 'https://open.spotify.com/track/4eqHEzFsCCiGALC1MHbqnU'
    }
  };

  musicSelect.addEventListener('change', () => {
    const key = musicSelect.value;
    if (key === 'off' || !SPOTIFY_TRACKS[key]) {
      spotifyPanel.classList.add('hidden');
      spotifyIframe.src = '';
      if (window.LofiAudio) window.LofiAudio.stop();
      return;
    }

    const track = SPOTIFY_TRACKS[key];
    spotifyTitle.textContent = track.title;
    spotifyOpenLink.href = track.url;
    spotifyIframe.src = `https://open.spotify.com/embed/track/${track.id}?utm_source=generator&theme=0`;
    spotifyPanel.classList.remove('hidden');
    showToast(`Loaded ${track.title} on Spotify player`);
  });

  btnSpotifyClose.addEventListener('click', () => {
    spotifyPanel.classList.add('hidden');
    spotifyIframe.src = '';
    musicSelect.value = 'off';
  });

  // ---------------------------------------------------------------------------
  // PWA Installation & Service Worker
  // ---------------------------------------------------------------------------
  let deferredInstallPrompt = null;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    btnInstallApp.classList.remove('hidden');
  });

  btnInstallApp.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (outcome === 'accepted') {
      btnInstallApp.classList.add('hidden');
    }
  });

  window.addEventListener('appinstalled', () => {
    btnInstallApp.classList.add('hidden');
    showToast('2 A.M. installed as an app!');
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch((err) => {
        console.warn('[PWA] Service Worker registration failed:', err);
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Ambience Sound Layers (Rain, Coffee Shop, Fireplace, Piano)
  // ---------------------------------------------------------------------------
  if (btnAmbienceToggle && ambiencePanel) {
    btnAmbienceToggle.addEventListener('click', () => {
      const opening = ambiencePanel.classList.contains('hidden');
      ambiencePanel.classList.toggle('hidden', !opening);
      btnAmbienceToggle.setAttribute('aria-expanded', String(opening));
      btnAmbienceToggle.classList.toggle('active', opening);
    });
  }
  if (btnAmbienceClose && ambiencePanel) {
    btnAmbienceClose.addEventListener('click', () => {
      ambiencePanel.classList.add('hidden');
      btnAmbienceToggle?.setAttribute('aria-expanded', 'false');
      btnAmbienceToggle?.classList.remove('active');
    });
  }
  document.querySelectorAll('.amb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const layer = btn.dataset.amb;
      const isOn = window.CafeAudio?.toggleAmbience?.(layer);
      btn.classList.toggle('active', Boolean(isOn));
      showToast(`${isOn ? 'Enabled' : 'Muted'} ${btn.textContent.trim()}`);
    });
  });

  // ---------------------------------------------------------------------------
  // Help Ping & Pond Toss Toolbar Actions
  // ---------------------------------------------------------------------------
  if (btnHelpPing) {
    btnHelpPing.addEventListener('click', () => {
      if (socket && socketConnected && hasJoined) {
        socket.emit('player:help:ping', { topic: currentProfile.topic || 'studying' });
        window.CafeAudio?.playHelpPing?.();
        showToast('Sent a Help Ping to the cafe! 🙋');
      } else {
        showToast('Connect to the server to call friends for help.');
      }
    });
  }

  if (btnPondToss) {
    btnPondToss.addEventListener('click', () => {
      if (window.CAFE_SCENE?.triggerPondToss) {
        window.CAFE_SCENE.triggerPondToss(null);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Coffee & Desserts Menu (Crisp Minecraft/Pixel Icons)
  // ---------------------------------------------------------------------------
  function drawMenuPixelIcon(canvas, itemId) {
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const p = (x, y, w, h, c) => {
      ctx.fillStyle = c;
      ctx.fillRect(x, y, w, h);
    };

    if (itemId === 'latte') {
      p(3, 5, 9, 8, '#f5ebd6'); p(12, 7, 2, 4, '#f5ebd6');
      p(4, 6, 7, 2, '#9c6644'); p(5, 6, 4, 1, '#fff5e4');
      p(2, 13, 11, 2, '#d4c3a3');
    } else if (itemId === 'iced-americano') {
      p(4, 3, 8, 11, '#a9def9'); p(5, 5, 6, 8, '#3b2416');
      p(5, 5, 2, 2, '#e0f7ff'); p(8, 7, 2, 2, '#e0f7ff');
      p(9, 1, 1, 6, '#f29cb8');
    } else if (itemId === 'espresso') {
      p(4, 7, 7, 6, '#3d345e'); p(11, 8, 2, 3, '#3d345e');
      p(5, 8, 5, 2, '#23130b'); p(6, 5, 1, 2, '#d9d9d9'); p(8, 4, 1, 2, '#d9d9d9');
      p(3, 13, 9, 2, '#231d3b');
    } else if (itemId === 'dalgona') {
      p(4, 4, 8, 10, '#f5ebd6'); p(5, 8, 6, 5, '#e8dcc8');
      p(4, 4, 8, 4, '#c48f56'); p(5, 3, 6, 2, '#d9a76a');
    } else if (itemId === 'tiramisu') {
      p(2, 5, 12, 9, '#5e3a24'); p(2, 7, 12, 2, '#f5ebd6');
      p(2, 10, 12, 2, '#3d2214'); p(2, 5, 12, 2, '#f5ebd6');
      p(4, 4, 8, 1, '#402212');
    } else if (itemId === 'blueberry-cheesecake') {
      p(2, 6, 12, 8, '#f5ebd6'); p(2, 12, 12, 2, '#c49a6c');
      p(2, 5, 12, 2, '#5a3d99'); p(5, 3, 2, 2, '#3d2673'); p(9, 4, 2, 2, '#4f328c');
    } else if (itemId === 'apple-tart') {
      p(2, 7, 12, 6, '#c48b47'); p(3, 6, 10, 5, '#a82c2c');
      p(4, 6, 2, 5, '#e3b26f'); p(8, 6, 2, 5, '#e3b26f');
      p(3, 8, 10, 1, '#e3b26f');
    } else if (itemId === 'choco-truffle') {
      p(2, 5, 12, 9, '#2c170f'); p(2, 8, 12, 2, '#4f2b1c');
      p(2, 4, 12, 2, '#3d2015'); p(7, 2, 2, 2, '#6e3c26');
    } else if (itemId === 'honey-waffle') {
      p(2, 5, 12, 9, '#d99b38');
      p(4, 7, 2, 2, '#a36b1c'); p(7, 7, 2, 2, '#a36b1c'); p(10, 7, 2, 2, '#a36b1c');
      p(4, 10, 2, 2, '#a36b1c'); p(7, 10, 2, 2, '#a36b1c'); p(10, 10, 2, 2, '#a36b1c');
      p(5, 4, 6, 2, '#ffd166');
    } else {
      p(4, 5, 8, 7, '#f4a261');
    }
  }

  function renderCafeMenu() {
    if (!menuGrid) return;
    menuGrid.innerHTML = '';
    const items = window.CAFE_CONFIG.MENU_ITEMS || [];
    items.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'menu-card';
      const cv = document.createElement('canvas');
      drawMenuPixelIcon(cv, item.id);
      const nameEl = document.createElement('div');
      nameEl.className = 'menu-name';
      nameEl.textContent = item.name;
      const catEl = document.createElement('div');
      catEl.className = 'menu-cat';
      catEl.textContent = item.category;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'menu-order-btn';
      btn.textContent = 'Order ☕';
      btn.addEventListener('click', () => {
        window.CafeAudio?.playYay?.();
        showToast(`Enjoy your ${item.name}!`);
        if (socket && socketConnected && hasJoined) {
          socket.emit('menu:order', { itemName: item.name });
        }
        if (window.CAFE_SCENE) {
          window.CAFE_SCENE.showSpeechBubble(`Ordered ${item.name}! ☕`);
        }
      });
      card.append(cv, nameEl, catEl, btn);
      menuGrid.appendChild(card);
    });
  }

  function setMenuOpen(open) {
    if (!menuPanel) return;
    menuPanel.classList.toggle('collapsed', !open);
    btnMenuToggle?.setAttribute('aria-expanded', String(open));
    btnMenuToggle?.classList.toggle('active', open);
    if (open) {
      setTasksOpen(false);
      setShopOpen(false);
      setNotesOpen(false);
      setRanksOpen(false);
      setHostOpen(false);
    }
  }

  btnMenuToggle?.addEventListener('click', () => setMenuOpen(menuPanel.classList.contains('collapsed')));
  btnMenuMin?.addEventListener('click', () => setMenuOpen(false));
  renderCafeMenu();

  // Gentle Study Affirmations (every ~2.5 minutes)
  const affirmations = window.CAFE_CONFIG.AFFIRMATIONS || [];
  if (affirmations.length) {
    let affIdx = Math.floor(Math.random() * affirmations.length);
    setInterval(() => {
      if (!document.hidden) {
        showToast(`✨ ${affirmations[affIdx % affirmations.length]}`);
        affIdx += 1;
      }
    }, 150000);
  }

  // Mount the Pure 3D Three.js Study Cafe & load persisted state
  if (window.Cafe3D) {
    window.Cafe3D.mount(gameContainer, worldLabels);
  }
  fetchState();
})();
