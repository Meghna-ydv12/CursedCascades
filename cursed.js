let x = 0, y = 0;
let mouseX = 0, mouseY = 0;
let wand = null;

document.addEventListener('DOMContentLoaded', () => {
  wand = document.getElementById('magic-wand');

  if (!wand) return; // Avoid errors if wand not found

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX - 10;
    mouseY = e.clientY - 10;
  });

  function animateWand() {
    x += (mouseX - x) * 0.2;
    y += (mouseY - y) * 0.2;

    wand.style.left = x + 'px';
    wand.style.top = y + 'px';

    requestAnimationFrame(animateWand);
  }

  animateWand();
});


function enterSite() {
  document.getElementById('opening-screen').style.display = 'none';
  document.getElementById('mansion-map').classList.remove('hidden');
  document.getElementById('logo-container').classList.remove('hidden');
  document.querySelectorAll('#opening-screen .firefly').forEach(f => f.remove());
}


const houseNames = {
  1: "The Banshee Bungalow",
  2: "The Phantom Manor",
  3: "Crypt of Cascades"
};

const mansionLevels = {
  1: { unlocked: 8, stars: [3, 2, 1, 3, 2, 2, 3, 1] },
  2: { unlocked: 5, stars: [2, 2, 1, 0, 0] },
  3: { unlocked: 3, stars: [1, 1, 0] }
};

const levelQuestions = {
  "1-1": "Create a simple HTML page with a heading and a paragraph.",
  "1-2": "Add an image and a link to your HTML page.",
  "1-3": "Create an unordered list and an ordered list in HTML.",
  "1-4": "Use HTML to create a basic form with name and email input fields.",
  "1-5": "Embed a YouTube video on your web page.",
  "1-6": "Create a table with at least 2 rows and 3 columns.",
  "1-7": "Add semantic elements like <article> and <section> to a page.",
  "1-8": "Create an HTML page using divs and spans for layout.",
  "2-1": "Write CSS to change the background and text color of a page.",
  "2-2": "Add a hover effect to a button using CSS.",
  "2-3": "Use CSS Flexbox to center a div horizontally and vertically.",
  "2-4": "Create a responsive navigation bar using CSS.",
  "2-5": "Add custom fonts and shadows to headings using CSS.",
  "3-1": "Write JS to show an alert when a button is clicked.",
  "3-2": "Use JS to change the content of a paragraph when clicked.",
  "3-3": "Use JS to validate an email input field on form submit."
};

const levelPositions = [
  { x: 100, y: 2770 }, { x: 220, y: 2600 }, { x: 160, y: 2400 },
  { x: 60, y: 2200 }, { x: 50, y: 2000 }, { x: 80, y: 1800 },
  { x: 150, y: 1600 }, { x: 160, y: 1400 }, { x: 200, y: 1200 },
  { x: 290, y: 1000 }, { x: 250, y: 800 }, { x: 210, y: 600 },
  { x: 270, y: 400 }, { x: 330, y: 200 }, { x: 360, y: 50 }
];

function showMainMenu() {
  document.getElementById("opening-screen").classList.add("fade-out");
  setTimeout(() => {
    document.getElementById("opening-screen").style.display = "none";
    document.getElementById("mansion-map").classList.remove("hidden");
    document.getElementById("logo-container").classList.remove("hidden");
  }, 1000);
}

function openLevels(mansionId) {
  document.getElementById('mansion-map').classList.add('hidden');
  document.getElementById('logo-container').classList.add('hidden');

  const screen = document.getElementById('level-screen');
  screen.classList.remove('hidden', 'banshee-bg', 'phantom-bg', 'crypt-bg');
  screen.classList.add(['', 'banshee-bg', 'phantom-bg', 'crypt-bg'][mansionId]);
  document.getElementById('mansion-title').textContent = houseNames[mansionId];
  createLevelNodes(mansionId);
  document.querySelector('.level-scroll-viewport').scrollTop = 0;
}

function createLevelNodes(mansionId) {
  const container = document.getElementById('level-nodes');
  container.innerHTML = '';
  const { unlocked, stars } = mansionLevels[mansionId];

  levelPositions.forEach((pos, i) => {
    const level = document.createElement('div');
    const isUnlocked = i + 1 <= unlocked;

    level.className = 'level-node' + (isUnlocked ? '' : ' locked');
    level.style.left = (pos.x - 30) + 'px';
    level.style.top = (pos.y - 30) + 'px';

    const num = document.createElement('div');
    num.className = 'level-num';
    num.textContent = i + 1;
    level.appendChild(num);

    const starsDiv = document.createElement('div');
    starsDiv.className = 'stars';
    for (let s = 0; s < 3; s++) {
      const star = document.createElement('span');
      star.className = 'star';
      star.innerHTML = s < (stars[i] || 0) ? '★' : '☆';
      starsDiv.appendChild(star);
    }
    level.appendChild(starsDiv);

    if (isUnlocked) {
      level.onclick = () => openQuestionScreen(mansionId, i + 1);
    }

    container.appendChild(level);
  });
}

function goBack() {
  document.getElementById('level-screen').classList.add('hidden');
  document.getElementById('mansion-map').classList.remove('hidden');
  document.getElementById('logo-container').classList.remove('hidden');
}

function openQuestionScreen(mansionId, levelNumber) {
  document.getElementById('question-screen').classList.remove('hidden');
  document.getElementById('level-screen').classList.add('hidden');

  document.getElementById('output-area').style.display = "none";
  document.getElementById('output-area').textContent = "";
  document.getElementById('test-input').value = "";

  const key = `${mansionId}-${levelNumber}`;
  document.getElementById('question-title').textContent = `${houseNames[mansionId]} - Level ${levelNumber}`;
  document.getElementById('question-text').textContent = levelQuestions[key] || "🧟‍♂️ No question for this level yet!";

  if (monacoEditor) {
    monacoEditor.setValue('');
    setTimeout(() => {
      monacoEditor.layout();
      monacoEditor.focus();
    }, 100);
  }
}

function closeQuestion() {
  document.getElementById('question-screen').classList.add('hidden');
  document.getElementById('level-screen').classList.remove('hidden');
}

function runCode() {
  const output = document.getElementById('output-area');
  output.textContent = "🎃 Your code ran (demo only).\nTest input: " + document.getElementById('test-input').value;
  output.style.display = "block";
}

function submitCode() {
  const output = document.getElementById('output-area');
  output.textContent = "🧙‍♂️ Code submitted (demo only)";
  output.style.display = "block";
}

let monacoEditor;

window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('mansion-map').classList.add('hidden');
  document.getElementById('level-screen').classList.add('hidden');
  document.getElementById('question-screen').classList.add('hidden');
  document.getElementById('opening-screen').classList.remove('hidden');

  require.config({ paths: { vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs" } });

  require(["vs/editor/editor.main"], () => {
    monacoEditor = monaco.editor.create(document.getElementById('monaco-editor'), {
      value: '',
      language: 'html',
      theme: 'vs-dark',
      automaticLayout: true,
      fontSize: 15,
      fontFamily: 'JetBrains Mono, monospace',
      minimap: { enabled: false }
    });

    monacoEditor.onDidChangeModelContent(() => {
      const position = monacoEditor.getPosition();
      const model = monacoEditor.getModel();
      const lineContent = model.getLineContent(position.lineNumber);

      if (lineContent.trim() === '!') {
        model.pushEditOperations([], [{
          range: new monaco.Range(position.lineNumber, 1, position.lineNumber, lineContent.length + 1),
          text: [
            '<!DOCTYPE html>',
            '<html lang="en">',
            '<head>',
            '\t<meta charset="UTF-8">',
            '\t<meta name="viewport" content="width=device-width, initial-scale=1.0">',
            '\t<title>Document</title>',
            '</head>',
            '<body>',
            '\t',
            '</body>',
            '</html>'
          ].join('\n')
        }], () => null);
      }
    });
  });

  createFireflies(); // 🧚 Activate fireflies after DOM is loaded
});

function createFireflies(count = 15) {
  const container = document.getElementById('opening-screen'); // Target only opening screen

  for (let i = 0; i < count; i++) {
    const firefly = document.createElement('div');
    firefly.classList.add('firefly');
    firefly.style.left = Math.random() * 100 + 'vw';
    firefly.style.top = Math.random() * 100 + 'vh';
    container.appendChild(firefly);
    animateFirefly(firefly);
  }
}

function animateFirefly(firefly) {
  setInterval(() => {
    firefly.style.left = Math.random() * 100 + 'vw';
    firefly.style.top = Math.random() * 100 + 'vh';
  }, 3000 + Math.random() * 3000);
}

// Chatbot Toggle
document.getElementById("chatbot-toggle").addEventListener("click", () => {
  const bot = document.getElementById("chatbot-container");
  bot.classList.toggle("open");

  if (bot.classList.contains("open")) {
    document.getElementById("chat-input").focus();
  }
});

// Send Message
function sendMessage() {
  const input = document.getElementById("chat-input");
  const message = input.value.trim();
  if (!message) return;

  const chatBox = document.getElementById("chat-messages");

  // User message
  const userMsg = document.createElement("div");
  userMsg.className = "chat-message user";
  userMsg.textContent = message;
  chatBox.appendChild(userMsg);

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  // Bot response
  setTimeout(() => {
    const botMsg = document.createElement("div");
    botMsg.className = "chat-message";
    botMsg.textContent = getBotResponse(message);
    chatBox.appendChild(botMsg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 500);
}

// Allow Enter to send
document.getElementById("chat-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});
