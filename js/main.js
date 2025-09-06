// ------------------- Configuración del Canvas ------------------- //
const canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

// Dimensiones del canvas
const canvas_width = 800;
const canvas_height = 600;
canvas.width = canvas_width;
canvas.height = canvas_height;

// Fondo del canvas
canvas.style.background = "#ff8";

// ------------------- Función auxiliar para colores aleatorios ------------------- //
function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// ------------------- Clase Circle ------------------- //
class Circle {
  constructor(x, y, radius, color, text, speedX, speedY) {
    this.radius = radius;

    // Ajusta posición inicial para que no se dibuje cortado
    this.posX = Math.max(radius, Math.min(x, canvas_width - radius));
    this.posY = Math.max(radius, Math.min(y, canvas_height - radius));

    this.color = color; // Color del círculo y del texto
    this.text = text;   // Texto dentro del círculo
    this.dx = speedX;   // Velocidad en X
    this.dy = speedY;   // Velocidad en Y
  }

  // Dibujar círculo y texto
  draw(context) {
    context.beginPath();
    context.strokeStyle = this.color;
    context.fillStyle = this.color;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "20px Arial";
    context.fillText(this.text, this.posX, this.posY);
    context.lineWidth = 2;
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
    context.stroke();
    context.closePath();
  }

  // Actualiza posición y rebota en los bordes
  update(context) {
    this.draw(context);

    if (this.posX + this.radius > canvas_width || this.posX - this.radius < 0) this.dx = -this.dx;
    if (this.posY + this.radius > canvas_height || this.posY - this.radius < 0) this.dy = -this.dy;

    this.posX += this.dx;
    this.posY += this.dy;
  }
}

// ------------------- Crear 10 círculos aleatorios ------------------- //
let arrayCircle = [];

for (let i = 0; i < 10; i++) {
  let radius = Math.floor(Math.random() * 50 + 30); // Radio 30-80

  // Posición aleatoria dentro del canvas evitando que se salga
  let x = Math.random() * (canvas_width - 2 * radius) + radius;
  let y = Math.random() * (canvas_height - 2 * radius) + radius;

  // Velocidades aleatorias X e Y entre -3 y 3
  let speedX = Math.random() * 6 - 3;
  let speedY = Math.random() * 6 - 3;

  let color = getRandomColor();
  let text = i + 1;

  let circle = new Circle(x, y, radius, color, text, speedX, speedY);
  arrayCircle.push(circle);
}

// ------------------- Círculos Tec1 y Tec2 (comentados) -------------------
/* 
let randomX2 = canvas_width/2;
let randomY2 = canvas_height/2;
let randomRadius2 = 50;

let miCirculo1 = new Circle(randomX2, randomY2, randomRadius2, "blue", "Tec1", 5, 3);
let miCirculo2 = new Circle(randomX2, randomY2, randomRadius2, "red", "Tec2", 2, 4);
*/

// ------------------- Bucle de animación ------------------- //
function animate() {
  requestAnimationFrame(animate); // Llama al siguiente frame
  ctx.clearRect(0, 0, canvas_width, canvas_height); // Limpia canvas

  // Animar los 10 círculos
  for (let i = 0; i < arrayCircle.length; i++) {
    arrayCircle[i].update(ctx);
  }

  // Animar Tec1 y Tec2 si se desea activarlos
  // miCirculo1.update(ctx);
  // miCirculo2.update(ctx);
}

// Inicia la animación
animate();
