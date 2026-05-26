const keys = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ' '];

let currentKeyIndex = 0;

const keyElement = document.getElementById('key');
const statusElement = document.getElementById('status');
const terminalContainer = document.getElementById('pnotify-terminal-container');
const newGameBtn = document.getElementById('new-game-btn');

const PNotify = {
  success: function(config) {
    terminalContainer.innerHTML = `<span style="color: green;">[SUCCESS] PNotify: ${config.text}</span>`;
  },
  error: function(config) {
    terminalContainer.innerHTML = `<span style="color: red;">[ERROR] PNotify: ${config.text}</span>`;
  },
  info: function(config) {
    terminalContainer.innerHTML = `<span style="color: blue;">[INFO] PNotify: ${config.text}</span>`;
  }
};

function updateKey() {
  if (currentKeyIndex < keys.length) {
    const nextKey = keys[currentKeyIndex];
    keyElement.textContent = nextKey === ' ' ? 'Space' : nextKey;
  } else {
    keyElement.textContent = '🎉';
    statusElement.textContent = 'Гру завершено';
    PNotify.success({
      text: 'Ви успішно пройшли гру!'
    });
  }
}

updateKey();

window.addEventListener('keydown', (event) => {
  if (currentKeyIndex >= keys.length) return;

  const targetKey = keys[currentKeyIndex];

  if (event.key.toLowerCase() === targetKey.toLowerCase()) {
    currentKeyIndex++;
    
    updateKey();
    
    PNotify.info({
      text: 'Клавішу змінено. Продовжуйте натискання!'
    });
  } else {
    const displayTarget = targetKey === ' ' ? 'Space' : targetKey;
    PNotify.error({
      text: `Неправильна клавіша! Ви натиснули "${event.key}", а потрібно було "${displayTarget}"`
    });
  }
});

window.addEventListener('keypress', (event) => {
  event.preventDefault();
});

newGameBtn.addEventListener('click', () => {
  currentKeyIndex = 0;
  statusElement.textContent = 'Гра триває';
  updateKey();

  PNotify.info({
    text: 'Гру перезапущено. Встановлено початковий ключ.'
  });
});
