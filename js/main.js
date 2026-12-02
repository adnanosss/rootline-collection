const stage = document.getElementById('stage');

// mise à l'échelle 16:9 (plein écran / diaporama)
function fit() {
  const s = Math.min(innerWidth / 1600, innerHeight / 900);
  stage.style.transform = `translate(${-800 * s}px,${-450 * s}px) scale(${s})`;
}
addEventListener('resize', fit); fit();

// étincelles
const sp = document.getElementById('sparkles');
for (let i = 0; i < 26; i++) {
  const e = document.createElement('i'); e.className = 'sp';
  e.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;--s:${10 + Math.random() * 26}px;--t:${2.4 + Math.random() * 3.2}s;--dl:${-Math.random() * 6}s`;
  sp.append(e);
}

// touche F = plein écran
addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'f') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
});

// petits liens entre chaque mot et son t-shirt
document.querySelectorAll('.col').forEach((col) => {
  col.querySelectorAll('.chip').forEach((chip) => {
    const x = parseFloat(chip.style.getPropertyValue('--x')), y = parseFloat(chip.style.getPropertyValue('--y'));
    const ax = x * 0.55, ay = y * 0.5 - 20;
    const len = Math.hypot(x - ax, y - ay), ang = Math.atan2(y - ay, x - ax);
    const l = document.createElement('i'); l.className = 'link';
    l.style.cssText = `left:${ax}px;top:${ay}px;width:${len}px;transform:rotate(${ang}rad)`;
    col.insertBefore(l, chip);
  });
});
