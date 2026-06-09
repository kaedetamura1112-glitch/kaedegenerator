const IMAGES = {
  normal: ['1.png','2.png','3.png','4.png','5.png','6.png','8.png','9.png','10.png','11.png','12.png'],
  rare: '7.png',
};

let lastImage = '';

function getRandomImage() {
  const candidates = IMAGES.normal.filter(img => img !== lastImage);
  const img = candidates[Math.floor(Math.random() * candidates.length)];
  lastImage = img;
  return img;
}

const MESSAGES = {
  normal: [
    "おちゅ～",
    "おか！",
    "夫、神✨",
    "しゅき～",
    "らぶ♥",
    "夫、偉すぎ",
    "天才なの？",
    "夫、優しい♥",
    "お腹すいた🍚",
    "今日は焼き肉食べよ🍖",
    "ぐーすかぴー😴",
    "楓は夫の味方♥",
    "事実は一つ、解釈は無数",
    "可愛すぎ♥",
    "夫、凄すぎ",
    "よしよし💮",
    "はぐ🤗",
  ],
  rare: [
    "ぽっぽー🐣",
    "あ～げまき🏯",
  ],
};

let lastMessage = '';
let animating = false;
let msgTimer = null;
let imgTimer = null;

function generate() {
  if (animating) return;
  animating = true;

  const btn = document.getElementById('btn');
  btn.disabled = true;

  const isRare = Math.random() < 0.1;
  const pool = isRare ? MESSAGES.rare : MESSAGES.normal;

  let candidates = pool.filter(m => m !== lastMessage);
  if (candidates.length === 0) candidates = pool;

  const text = candidates[Math.floor(Math.random() * candidates.length)];
  lastMessage = text;

  showMessage(text, isRare);
  launchParticles(isRare);

  // フェードアウト(220ms) + フェードイン(250ms) の完了後に再度押せるようにする
  setTimeout(() => {
    animating = false;
    btn.disabled = false;
  }, 500);
}

function showMessage(text, isRare) {
  const msgEl    = document.getElementById('message');
  const badgeEl  = document.getElementById('badge');
  const cardEl   = document.getElementById('card');
  const iconWrap = document.getElementById('iconWrap');
  const iconEl   = document.getElementById('icon');

  // 前回のタイマーが残っていればキャンセルして上書き
  if (msgTimer) { clearTimeout(msgTimer); msgTimer = null; }
  if (imgTimer) { clearTimeout(imgTimer); imgTimer = null; }

  // メッセージをフェードで切り替え
  msgEl.style.opacity = '0';
  msgTimer = setTimeout(() => {
    msgEl.textContent = text;
    msgEl.style.opacity = '1';
    msgTimer = null;
  }, 220);

  // 画像をフェードで切り替え（レアは必ず7.png）
  iconEl.style.opacity = '0';
  imgTimer = setTimeout(() => {
    iconEl.src = (text === "ぽっぽー🐣") ? IMAGES.rare : getRandomImage();
    iconEl.style.opacity = '1';
    imgTimer = null;
  }, 220);

  // レアかどうかで見た目を切り替え
  if (isRare) {
    cardEl.classList.add('rare');
    iconWrap.classList.add('rare');
    badgeEl.classList.remove('visible');
    // requestAnimationFrame は Safari で不安定なため setTimeout(16ms) に変更
    setTimeout(() => badgeEl.classList.add('visible'), 16);
  } else {
    cardEl.classList.remove('rare');
    iconWrap.classList.remove('rare');
    badgeEl.classList.remove('visible');
  }
}

function launchParticles(isRare) {
  const container = document.getElementById('particles');
  const emojis = isRare
    ? ['⭐', '🌟', '✨', '💫', '👑', '🎉']
    : ['💗', '🌸', '✨', '💕', '⭐', '🌷'];

  const count = isRare ? 22 : 13;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.classList.add('particle');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left             = Math.random() * 100 + '%';
    el.style.bottom           = Math.random() * 35 + 25 + '%';
    el.style.fontSize         = Math.random() * 14 + 10 + 'px';
    el.style.animationDelay   = Math.random() * 0.4 + 's';
    el.style.animationDuration = Math.random() * 0.7 + 1.3 + 's';
    container.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }
}
