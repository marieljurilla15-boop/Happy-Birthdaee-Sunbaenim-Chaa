document.getElementById("messageBtn").addEventListener("click", () => {
  document.getElementById("messageBox").classList.remove("hidden");
});
document.getElementById("closeBtn").addEventListener("click", () => {
  document.getElementById("messageBox").classList.add("hidden");
});

const balloonCanvas = document.getElementById("balloons");
const balloonCtx = balloonCanvas.getContext("2d");
balloonCanvas.width = window.innerWidth;
balloonCanvas.height = window.innerHeight;

let balloons = [];
for (let i = 0; i < 25; i++) {
  balloons.push({
    x: Math.random() * balloonCanvas.width,
    y: balloonCanvas.height + Math.random() * 200,
    r: 20 + Math.random() * 30,
    color: `hsl(${Math.random() * 360},70%,80%)`,
    speed: 1 + Math.random() * 2
  });
}

function drawBalloons() {
  balloonCtx.clearRect(0,0,balloonCanvas.width,balloonCanvas.height);
  balloons.forEach(b => {
    balloonCtx.beginPath();
    balloonCtx.fillStyle = b.color;
    balloonCtx.ellipse(b.x, b.y, b.r*0.8, b.r, 0, 0, Math.PI*2);
    balloonCtx.fill();
    // string
    balloonCtx.beginPath();
    balloonCtx.moveTo(b.x, b.y + b.r);
    balloonCtx.lineTo(b.x, b.y + b.r + 40);
    balloonCtx.strokeStyle = "#555";
    balloonCtx.stroke();

    b.y -= b.speed;
    if (b.y + b.r < 0) {
      b.y = balloonCanvas.height + 50;
      b.x = Math.random() * balloonCanvas.width;
    }
  });
  requestAnimationFrame(drawBalloons);
}
drawBalloons();
const confettiCanvas = document.getElementById("confetti");
const confettiCtx = confettiCanvas.getContext("2d");
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

let confetti = [];
for (let i = 0; i < 80; i++) {
  confetti.push({
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * confettiCanvas.height,
    w: 8,
    h: 14,
    color: `hsl(${Math.random()*360},70%,60%)`,
    speed: 1 + Math.random() * 2,
    angle: Math.random() * Math.PI
  });
}

function drawConfetti() {
  confettiCtx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
  confetti.forEach(c => {
    confettiCtx.save();
    confettiCtx.translate(c.x, c.y);
    confettiCtx.rotate(c.angle);
    confettiCtx.fillStyle = c.color;
    confettiCtx.fillRect(-c.w/2, -c.h/2, c.w, c.h);
    confettiCtx.restore();

    c.y += c.speed;
    c.angle += 0.02;
    if (c.y > confettiCanvas.height) {
      c.y = -10;
      c.x = Math.random() * confettiCanvas.width;
    }
  });
  requestAnimationFrame(drawConfetti);
}
drawConfetti();
const heartCanvas = document.getElementById("hearts");
const heartCtx = heartCanvas.getContext("2d");
heartCanvas.width = window.innerWidth;
heartCanvas.height = window.innerHeight;

let hearts = [];
for (let i = 0; i < 20; i++) {
  hearts.push({
    x: Math.random() * heartCanvas.width,
    y: heartCanvas.height + Math.random() * 200,
    size: 15 + Math.random() * 15,
    speed: 1 + Math.random() * 1.5,
    color: "rgba(255, 105, 180, 0.7)"
  });
}

function drawHeart(ctx, x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size/20, size/20);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(0, -3, -5, -15, -20, -15);
  ctx.bezierCurveTo(-40, -15, -40, 10, -40, 10);
  ctx.bezierCurveTo(-40, 25, -20, 45, 0, 60);
  ctx.bezierCurveTo(20, 45, 40, 25, 40, 10);
  ctx.bezierCurveTo(40, 10, 40, -15, 20, -15);
  ctx.bezierCurveTo(5, -15, 0, -3, 0, 0);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawHearts() {
  heartCtx.clearRect(0,0,heartCanvas.width,heartCanvas.height);
  hearts.forEach(h => {
    drawHeart(heartCtx, h.x, h.y, h.size, h.color);
    h.y -= h.speed;
    if (h.y + h.size < 0) {
      h.y = heartCanvas.height + 50;
      h.x = Math.random() * heartCanvas.width;
    }
  });
  requestAnimationFrame(drawHearts);
}
drawHearts();
const flowerCanvas = document.getElementById("flowers");
const flowerCtx = flowerCanvas.getContext("2d");
flowerCanvas.width = window.innerWidth;
flowerCanvas.height = window.innerHeight;

let flowers = [];
for (let i = 0; i < 25; i++) {
  flowers.push({
    x: Math.random() * flowerCanvas.width,
    y: Math.random() * flowerCanvas.height,
    r: 6 + Math.random() * 6,
    color: `hsl(${Math.random()*360},70%,80%)`,
    speed: 0.5 + Math.random()
  });
}
function drawFlowers() {
  flowerCtx.clearRect(0,0,flowerCanvas.width,flowerCanvas.height);
  flowers.forEach(f => {
    flowerCtx.beginPath();
    flowerCtx.fillStyle = f.color;
    flowerCtx.arc(f.x, f.y, f.r, 0, Math.PI*2);
    flowerCtx.fill();
    f.y += f.speed;
    if (f.y > flowerCanvas.height) {
      f.y = -10;
      f.x = Math.random() * flowerCanvas.width;
    }
  });
  requestAnimationFrame(drawFlowers);
}
drawFlowers();
const sparkleCanvas = document.getElementById("sparkles");
const sparkleCtx = sparkleCanvas.getContext("2d");
sparkleCanvas.width = window.innerWidth;
sparkleCanvas.height = window.innerHeight;

let sparkles = [];
for (let i = 0; i < 60; i++) {
  sparkles.push({
    x: window.innerWidth/2 + (Math.random()*400 - 200),
    y: window.innerHeight/2 - 100 + (Math.random()*120 - 60),
    r: Math.random() * 2 + 1,
    alpha: Math.random(),
    fade: 0.02 * (Math.random() > 0.5 ? 1 : -1)
  });
}

function drawSparkles() {
  sparkleCtx.clearRect(0,0,sparkleCanvas.width,sparkleCanvas.height);
  sparkles.forEach(s => {
    sparkleCtx.beginPath();
    sparkleCtx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    sparkleCtx.fillStyle = `rgba(255,255,255,${s.alpha})`;
    sparkleCtx.fill();

    s.alpha += s.fade;
    if (s.alpha <= 0 || s.alpha >= 1) s.fade *= -1;
  });
  requestAnimationFrame(drawSparkles);
}
drawSparkles();
