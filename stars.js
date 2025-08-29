
let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const min = 0.1;
const max = 1;
const pi = Math.PI * 2;
const stars = 1800;
let starArray = [];

for (let star = 1; star <= stars; star++) {
  const starObg = {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    rad: Math.random() * (max - min) + min,
    op: 1
  };
  starArray.push(starObg);
}

function createStars() {
  for (let i = 0; i < starArray.length; i++) {
    const star = starArray[i];

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.rad, 0, pi);
    ctx.fillStyle = `rgba(143, 165, 237, ${star.op})`;
    ctx.shadowColor = 'rgba(255,255,255,1)';
    ctx.shadowBlur = 20;
    ctx.fill();

  }
  
}
createStars();
