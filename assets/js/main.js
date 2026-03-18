const canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

// Obtiene las dimensiones de la pantalla actual (ajustado a la mitad como en tu código original)
const window_height = window.innerHeight / 2;
const window_width = window.innerWidth / 2;

// Configuración del Canvas
canvas.height = window_height;
canvas.width = window_width;
canvas.style.background = "#ff8";

class Circle {
  constructor(x, y, radius, color, text, speed) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = text;
    this.speed = speed;

    // Velocidad inicial en ejes X e Y
    this.dx = 1 * this.speed;
    this.dy = 1 * this.speed;
  }

  draw(context) {
    context.beginPath();

    // Estilo del texto
    context.fillStyle = this.color; // Usamos fillStyle para el texto
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "bold 16px Arial";
    context.fillText(this.text, this.posX, this.posY);

    // Estilo del círculo
    context.strokeStyle = this.color;
    context.lineWidth = 2;
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
    context.stroke();
    context.closePath();
  }

  update(context) {
    this.draw(context);

    // --- COLISIÓN EN EJE X ---
    if (this.posX + this.radius > window_width) {
      this.dx = -this.dx;
      this.posX = window_width - this.radius; // Reposiciona en el borde
    } else if (this.posX - this.radius < 0) {
      this.dx = -this.dx;
      this.posX = this.radius; // Reposiciona en el borde
    }

    // --- COLISIÓN EN EJE Y ---
    if (this.posY + this.radius > window_height) {
      this.dy = -this.dy;
      this.posY = window_height - this.radius; // Reposiciona en el borde
    } else if (this.posY - this.radius < 0) {
      this.dy = -this.dy;
      this.posY = this.radius; // Reposiciona en el borde
    }

    // Actualizar posición
    this.posX += this.dx;
    this.posY += this.dy;
  }
}

// Función auxiliar para generar posiciones que no toquen los bordes al inicio
function randomInRange(radius, limit) {
  // El rango va desde el radio hasta el (limite - radio)
  return Math.random() * (limit - radius * 2) + radius;
}

// Configuración de los círculos con valores aleatorios seguros
let r1 = Math.floor(Math.random() * 30 + 20);
let miCirculo = new Circle(
  randomInRange(r1, window_width),
  randomInRange(r1, window_height),
  r1,
  "blue",
  "Tec1",
  4
);

let r2 = Math.floor(Math.random() * 30 + 20);
let miCirculo2 = new Circle(
  randomInRange(r2, window_width),
  randomInRange(r2, window_height),
  r2,
  "red",
  "Tec2",
  3
);

// Bucle de animación
let updateCircle = function () {
  requestAnimationFrame(updateCircle);
  
  // Limpiar el canvas en cada frame
  ctx.clearRect(0, 0, window_width, window_height);
  
  // Actualizar y dibujar cada círculo
  miCirculo.update(ctx);
  miCirculo2.update(ctx);
};

// Iniciar animación
updateCircle();