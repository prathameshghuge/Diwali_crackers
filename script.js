const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function createFirework(x, y) {
  const colors = ["#ff0040", "#ff8000", "#ffff00", "#00ff00", "#00bfff", "#ff00ff"];
  for (let i = 0; i < 100; i++) {
    particles.push({
      x,
      y,
      color: colors[Math.floor(Math.random() * colors.length)],
      radius: random(1, 3),
      speed: random(2, 8),
      angle: random(0, 2 * Math.PI),
      alpha: 1
    });
  }

  const sound = document.getElementById("boomSound");
  sound.currentTime = 0;
  sound.play();
}

function animate() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += Math.cos(p.angle) * p.speed;
    p.y += Math.sin(p.angle) * p.speed;
    p.alpha -= 0.01;
    p.speed *= 0.98;

    if (p.alpha <= 0) {
      particles.splice(i, 1);
      i--;
      continue;
    }

    ctx.globalAlpha = p.alpha;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  }

  requestAnimationFrame(animate);
}

animate();

setInterval(() => {
  createFirework(random(100, canvas.width - 100), random(100, canvas.height / 2));
}, 1500);

canvas.addEventListener("click", (e) => {
  createFirework(e.clientX, e.clientY);
});

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
