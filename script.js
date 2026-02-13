// CARTE SURPRISE SAINT-VALENTIN - JS

const shadow = document.querySelector('.shadow');
const wrapper = document.querySelector('.wrapper');
const heartsLayer = document.getElementById('hearts');
const starsLayer = document.getElementById('stars');
const hint = document.getElementById('hint');
const hiddenText = document.getElementById('hiddenText');
let inactivityTimer;
let heartInterval;
let starInterval;

// Définir la position du projecteur et activer le mode réactif
const setSpot = (x, y) => {
  if (!shadow) return;
  shadow.classList.add('reactive');
  shadow.style.setProperty('--cX', `${(x / window.innerWidth) * 100}%`);
  shadow.style.setProperty('--cY', `${y}px`);
  checkTextReveal(x, y);
};

// Vérifier si le projecteur survole le texte et révéler avec un effet de masque fluide
const checkTextReveal = (x, y) => {
  if (!hiddenText) return;
  
  const textRect = hiddenText.getBoundingClientRect();
  const textCenterX = textRect.left + textRect.width / 2;
  const textCenterY = textRect.top + textRect.height / 2;
  const distance = Math.hypot(x - textCenterX, y - textCenterY);

  // Mettre à jour mask-image pour suivre le curseur
  const maskX = x - textRect.left;
  const maskY = y - textRect.top;
  const maskGradient = `radial-gradient(circle 180px at ${maskX}px ${maskY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 60%, rgba(0,0,0,0) 100%)`;
  hiddenText.style.maskImage = maskGradient;
  hiddenText.style.webkitMaskBoxImage = maskGradient;

  // Révéler si le projecteur est à portée
  if (distance < 250) {
    hiddenText.classList.add('revealed');
  } else {
    hiddenText.classList.remove('revealed');
  }
};

// Faire osciller la lampe avec le curseur
const swayLamp = (x) => {
  if (!wrapper) return;
  const delta = Math.max(-1, Math.min(1, (x - window.innerWidth / 2) / (window.innerWidth / 2)));
  wrapper.style.transform = `rotate(${delta * 20}deg)`;
};

// Créer un cœur flottant avec des propriétés aléatoires
const spawnHeart = () => {
  if (!heartsLayer) return;
  
  const h = document.createElement('div');
  h.className = 'heart';
  
  // Propriétés aléatoires pour chaque cœur
  const size = Math.random() * 14 + 15;
  const left = Math.random() * 100;
  const duration = Math.random() * 5 + 6;
  const dx = (Math.random() * 2 - 1) * 120;
  const opacity = Math.random() * 0.4 + 0.6;
  const scale = Math.random() * 0.6 + 0.8;
  
  h.style.setProperty('--size', `${size}px`);
  h.style.setProperty('--left', `${left}%`);
  h.style.setProperty('--dur', `${duration}s`);
  h.style.setProperty('--dx', `${dx}px`);
  h.style.setProperty('--op', opacity);
  h.style.setProperty('--scale', scale);
  
  // Supprimer le cœur après l'animation
  h.addEventListener('animationend', () => {
    if (h.parentNode === heartsLayer) {
      heartsLayer.removeChild(h);
    }
  });
  
  heartsLayer.appendChild(h);
  
  // Ajuster le z-index pour que les nouveaux cœurs soient au-dessus
  h.style.zIndex = Math.floor(Math.random() * 15);
};

// Créer des étoiles scintillantes en arrière-plan
const spawnStar = () => {
  if (!starsLayer) return;
  
  const s = document.createElement('div');
  s.className = 'star';
  
  const left = Math.random() * 100;
  const top = Math.random() * 100;
  const size = Math.random() * 1.5 + 0.5;
  const delay = Math.random() * 5;
  
  s.style.setProperty('--left', `${left}%`);
  s.style.setProperty('--top', `${top}%`);
  s.style.setProperty('--size', `${size}px`);
  s.style.setProperty('--delay', `${delay}s`);
  
  // Supprimer l'étoile après l'animation
  s.addEventListener('animationend', () => {
    if (s.parentNode === starsLayer) {
      starsLayer.removeChild(s);
    }
  });
  
  starsLayer.appendChild(s);
};

// Gérer le mouvement du curseur/toucher
const onMove = (e) => {
  let x, y;
  
  if (e.touches && e.touches[0]) {
    x = e.touches[0].clientX;
    y = e.touches[0].clientY;
  } else {
    x = e.clientX;
    y = e.clientY;
  }
  
  setSpot(x, y);
  swayLamp(x);
  
  if (hint) {
    hint.classList.add('hidden');
  }
  
  clearTimeout(inactivityTimer);
  inactivityTimer = setTimeout(() => {
    if (hint) {
      hint.classList.remove('hidden');
    }
  }, 3000);
};

// Démarrer la génération continue de cœurs
const startContinuousHearts = () => {
  // Arrêter tout intervalle existant
  if (heartInterval) clearInterval(heartInterval);
  if (starInterval) clearInterval(starInterval);
  
  // Créer plusieurs cœurs immédiatement
  for (let i = 0; i < 15; i++) {
    setTimeout(spawnHeart, i * 250);
  }
  
  // Créer plusieurs étoiles immédiatement
  for (let i = 0; i < 10; i++) {
    setTimeout(spawnStar, i * 400);
  }
  
  // Démarrer les intervalles continus
  heartInterval = setInterval(() => {
    spawnHeart();
    // Parfois créer 2-3 cœurs en même temps pour plus de densité
    if (Math.random() > 0.7) {
      setTimeout(spawnHeart, 100);
    }
    if (Math.random() > 0.9) {
      setTimeout(spawnHeart, 200);
    }
  }, 800); // Un cœur toutes les 800ms
  
  starInterval = setInterval(spawnStar, 150); // Une étoile toutes les 0.15 secondes
};

// Arrêter la génération de cœurs (optionnel)
const stopContinuousHearts = () => {
  if (heartInterval) clearInterval(heartInterval);
  if (starInterval) clearInterval(starInterval);
  heartInterval = null;
  starInterval = null;
};

// Initialisation
window.addEventListener('load', () => {
  setSpot(window.innerWidth / 2, 260);
  
  // Démarrer la génération continue de cœurs et étoiles
  startContinuousHearts();
  
  // Ajuster la densité basée sur la taille de l'écran
  setTimeout(() => {
    if (window.innerWidth < 768) {
      // Sur mobile, réduire légèrement la fréquence
      if (heartInterval) clearInterval(heartInterval);
      heartInterval = setInterval(() => {
        if (Math.random() > 0.3) spawnHeart();
      }, 1000);
    }
  }, 1000);
});

// Écouter les événements de mouvement
window.addEventListener('mousemove', onMove, { passive: true });
window.addEventListener('touchmove', onMove, { passive: true });

// Nettoyer les intervalles quand la page est cachée
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopContinuousHearts();
  } else {
    startContinuousHearts();
  }
});

// Redémarrer si la fenêtre est redimensionnée
window.addEventListener('resize', () => {
  startContinuousHearts();
});