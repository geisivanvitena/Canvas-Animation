const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

const circles = [];
const numCircles = 10;

// Função para gerar cor aleatória
function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r},${g},${b})`;
}

// Cria os círculos iniciais
for (let i = 0; i < numCircles; i++) {
  circles.push({
    x: Math.random() * (canvas.width - 40) + 20,
    y: Math.random() * (canvas.height - 40) + 20,
    radius: 20,
    color: randomColor(),
    dx: (Math.random() - 0.5) * 3, // velocidade horizontal
    dy: (Math.random() - 0.5) * 3  // velocidade vertical
  });
}

// Desenha um círculo
function drawCircle(circle) {
  ctx.beginPath();
  ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
  ctx.fillStyle = circle.color;
  ctx.fill();
  ctx.closePath();
}

// Atualiza a posição e a cor dos círculos
function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  circles.forEach(circle => {
    // Move o círculo
    circle.x += circle.dx;
    circle.y += circle.dy;

    // Inverte a direção ao bater nas bordas
    if (circle.x + circle.radius > canvas.width || circle.x - circle.radius < 0) {
      circle.dx = -circle.dx;
    }
    if (circle.y + circle.radius > canvas.height || circle.y - circle.radius < 0) {
      circle.dy = -circle.dy;
    }

    // Muda a cor lentamente (exemplo simples)
    // Faz uma leve mudança na cor (modo RGB)
    const colorValues = circle.color.match(/\d+/g).map(Number);
    for(let i = 0; i < 3; i++){
      colorValues[i] += (Math.random() - 0.5) * 10;
      colorValues[i] = Math.min(255, Math.max(0, colorValues[i]));
    }
    circle.color = `rgb(${colorValues.map(v => Math.floor(v)).join(',')})`;

    drawCircle(circle);
  });

  requestAnimationFrame(update);
}

// Detecta clique no canvas para mudar a cor do círculo clicado
canvas.addEventListener('click', function(event){
  const rect = canvas.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const clickY = event.clientY - rect.top;

  circles.forEach(circle => {
    const dist = Math.hypot(circle.x - clickX, circle.y - clickY);
    if(dist <= circle.radius){
      // Muda a cor para uma nova cor aleatória quando clicado
      circle.color = randomColor();
    }
  });
});

// Inicia a animação
update();