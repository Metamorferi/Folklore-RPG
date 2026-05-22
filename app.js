const menuToggle = document.getElementById('menuToggle');
const sideMenu = document.getElementById('sideMenu');
const menuOverlay = document.getElementById('menuOverlay');

if (menuToggle && sideMenu && menuOverlay) {
  const closeMenu = () => {
    sideMenu.classList.remove('open');
    menuOverlay.classList.remove('visible');
    menuToggle.classList.remove('active');
  };

  menuToggle.addEventListener('click', () => {
    sideMenu.classList.toggle('open');
    menuOverlay.classList.toggle('visible');
    menuToggle.classList.toggle('active');
  });

  menuOverlay.addEventListener('click', closeMenu);
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

const storiesData = [
  {
    title: 'A Lenda da Mata Viva',
    description: 'Exemplo de conto inicial para apresentar o universo e testar o modal.',
    thumb: 'assets/palette-green-1.jpg',
    pdf: 'stories/historia-1.pdf'
  },
  {
    title: 'Os Encantados do Rio Antigo',
    description: 'Estrutura pronta para novas campanhas, contos e aventuras curtas.',
    thumb: 'assets/palette-green-2.jpg',
    pdf: 'stories/historia-2.pdf'
  },
  {
    title: 'O Chamado da Ancestralidade',
    description: 'Card extra para mostrar a flexibilidade da grade estilo biblioteca.',
    thumb: 'assets/runes-pattern.jpeg',
    pdf: 'stories/historia-3.pdf'
  }
];

const storiesGrid = document.getElementById('storiesGrid');
const storyModal = document.getElementById('storyModal');
const storyModalTitle = document.getElementById('storyModalTitle');
const storyModalFrame = document.getElementById('storyModalFrame');
const storyModalLink = document.getElementById('storyModalLink');
const closeStoryModal = document.getElementById('closeStoryModal');

if (storiesGrid) {
  storiesData.forEach((story) => {
    const card = document.createElement('article');
    card.className = 'story-card';
    card.innerHTML = `
      <img src="${story.thumb}" alt="Capa da história ${story.title}">
      <div class="story-body">
        <h3>${story.title}</h3>
        <p>${story.description}</p>
      </div>
    `;
    card.addEventListener('click', () => openStoryModal(story));
    storiesGrid.appendChild(card);
  });
}

function openStoryModal(story) {
  if (!storyModal) return;
  storyModal.classList.add('open');
  storyModal.setAttribute('aria-hidden', 'false');
  storyModalTitle.textContent = story.title;
  storyModalFrame.src = `${story.pdf}#toolbar=1&navpanes=0&scrollbar=1`;
  storyModalLink.href = story.pdf;
}

function closeModal() {
  if (!storyModal) return;
  storyModal.classList.remove('open');
  storyModal.setAttribute('aria-hidden', 'true');
  storyModalFrame.src = '';
}

if (closeStoryModal && storyModal) {
  closeStoryModal.addEventListener('click', closeModal);
  storyModal.addEventListener('click', (event) => {
    if (event.target === storyModal) closeModal();
  });
}

const pdfWrapper = document.getElementById('pdfWrapper');
let pdfZoom = 1;
const zoomInButton = document.getElementById('zoomIn');
const zoomOutButton = document.getElementById('zoomOut');

if (pdfWrapper && zoomInButton && zoomOutButton) {
  const applyZoom = () => {
    pdfWrapper.style.transform = `scale(${pdfZoom})`;
    pdfWrapper.style.height = `${76 / pdfZoom}vh`;
  };

  zoomInButton.addEventListener('click', () => {
    pdfZoom = Math.min(1.8, +(pdfZoom + 0.1).toFixed(2));
    applyZoom();
  });

  zoomOutButton.addEventListener('click', () => {
    pdfZoom = Math.max(0.8, +(pdfZoom - 0.1).toFixed(2));
    applyZoom();
  });
}

const attributeNames = [
  'Força',
  'Agilidade',
  'Resistência',
  'Carisma',
  'Inteligência',
  'Ancestralidade'
];

const attributesList = document.getElementById('attributesList');
const storageKey = 'folkloreCharacterSheet';
const characterName = document.getElementById('characterName');
const characterTraits = document.getElementById('characterTraits');
const characterInventory = document.getElementById('characterInventory');
const spiritualEvolution = document.getElementById('spiritualEvolution');
const spiritualValue = document.getElementById('spiritualValue');
const orbitInputs = document.querySelectorAll('[data-orbit]');

const defaultSheetState = {
  name: '',
  traits: '',
  inventory: '',
  spiritual: 0,
  orbitValues: ['', '', '', '', ''],
  attributes: Object.fromEntries(attributeNames.map((attr) => [attr, { value: 0, prof: false }]))
};

function getSheetState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved) return structuredClone(defaultSheetState);
    return {
      ...structuredClone(defaultSheetState),
      ...saved,
      attributes: {
        ...structuredClone(defaultSheetState).attributes,
        ...(saved.attributes || {})
      }
    };
  } catch {
    return structuredClone(defaultSheetState);
  }
}

function saveSheetState(state) {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

if (attributesList) {
  let state = getSheetState();

  const updateSpiritualUI = () => {
    if (spiritualEvolution && spiritualValue) {
      spiritualEvolution.value = state.spiritual;
      spiritualValue.textContent = `${state.spiritual}/12`;
    }
  };

  const renderAttributes = () => {
    attributesList.innerHTML = '';
    attributeNames.forEach((attr) => {
      const attrState = state.attributes[attr];
      const row = document.createElement('div');
      row.className = 'attribute-row';

      const boxes = Array.from({ length: 12 }, (_, index) => `<span class="attr-box ${index < attrState.value ? 'filled' : ''}"></span>`).join('');

      row.innerHTML = `
        <div class="attribute-left">
          <button class="proficiency-toggle ${attrState.prof ? 'active' : ''}" data-prof="${attr}" aria-label="Marcar proficiência em ${attr}"></button>
          <strong>${attr}</strong>
        </div>
        <div class="attribute-controls">
          <button class="attr-btn" data-minus="${attr}">-</button>
          <div class="attr-boxes">${boxes}</div>
          <button class="attr-btn" data-plus="${attr}">+</button>
        </div>
        <div class="attr-value">${attrState.value}</div>
      `;
      attributesList.appendChild(row);
    });
  };

  const hydrateInputs = () => {
    characterName.value = state.name;
    characterTraits.value = state.traits;
    characterInventory.value = state.inventory;
    updateSpiritualUI();
    orbitInputs.forEach((input, index) => {
      input.value = state.orbitValues[index] || '';
    });
  };

  const commit = () => {
    saveSheetState(state);
    renderAttributes();
  };

  renderAttributes();
  hydrateInputs();

  attributesList.addEventListener('click', (event) => {
    const plusAttr = event.target.dataset.plus;
    const minusAttr = event.target.dataset.minus;
    const profAttr = event.target.dataset.prof;

    if (plusAttr) {
      state.attributes[plusAttr].value = Math.min(12, state.attributes[plusAttr].value + 1);
      commit();
    }

    if (minusAttr) {
      state.attributes[minusAttr].value = Math.max(0, state.attributes[minusAttr].value - 1);
      commit();
    }

    if (profAttr) {
      state.attributes[profAttr].prof = !state.attributes[profAttr].prof;
      commit();
    }
  });

  [
    [characterName, 'name'],
    [characterTraits, 'traits'],
    [characterInventory, 'inventory']
  ].forEach(([element, key]) => {
    element?.addEventListener('input', () => {
      state[key] = element.value;
      saveSheetState(state);
    });
  });

  spiritualEvolution?.addEventListener('input', () => {
    state.spiritual = Number(spiritualEvolution.value);
    updateSpiritualUI();
    saveSheetState(state);
  });

  orbitInputs.forEach((input) => {
    input.addEventListener('input', () => {
      const index = Number(input.dataset.orbit);
      state.orbitValues[index] = input.value;
      saveSheetState(state);
    });
  });
}

const diceCards = document.querySelectorAll('.dice-card');
const diceHistoryList = document.getElementById('diceHistory');
const diceHistoryKey = 'folkloreDiceHistory';

function getDiceHistory() {
  try {
    return JSON.parse(localStorage.getItem(diceHistoryKey)) || [];
  } catch {
    return [];
  }
}

function renderDiceHistory() {
  if (!diceHistoryList) return;
  const history = getDiceHistory();
  diceHistoryList.innerHTML = '';
  if (!history.length) {
    diceHistoryList.innerHTML = '<li>Nenhuma rolagem ainda.</li>';
    return;
  }

  history.forEach((entry) => {
    const item = document.createElement('li');
    item.textContent = `${entry.label}: ${entry.result}`;
    diceHistoryList.appendChild(item);
  });
}

function animateRoll(resultElement, sides, finalValue) {
  let count = 0;
  const interval = setInterval(() => {
    resultElement.textContent = Math.ceil(Math.random() * sides);
    count += 1;
    if (count >= 12) {
      clearInterval(interval);
      resultElement.textContent = finalValue;
    }
  }, 70);
}

if (diceCards.length) {
  renderDiceHistory();

  diceCards.forEach((card) => {
    card.addEventListener('click', () => {
      const sides = Number(card.dataset.sides);
      const result = Math.floor(Math.random() * sides) + 1;
      const resultElement = card.querySelector('.dice-result');
      animateRoll(resultElement, sides, result);

      const label = `D${sides}`;
      const history = getDiceHistory();
      history.unshift({ label, result });
      localStorage.setItem(diceHistoryKey, JSON.stringify(history.slice(0, 5)));
      setTimeout(renderDiceHistory, 900);
    });
  });
}
