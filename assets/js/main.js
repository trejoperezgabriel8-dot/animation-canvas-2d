const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Elementos del DOM
const inputCant = document.getElementById("cantidad");
const inputW = document.getElementById("inputWidth");
const inputH = document.getElementById("inputHeight");
const btnUpdate = document.getElementById("btnUpdate");

let arrayCircles = [];

class Circle {
    constructor(x, y, radius, hue, text, speed) {
        this.posX = x;
        this.posY = y;
        this.radius = radius;
        this.hue = hue; // Guardamos el tono de color (0-360)
        this.text = text;
        this.speed = speed;
        this.dx = (Math.random() < 0.5 ? 1 : -1) * this.speed;
        this.dy = (Math.random() < 0.5 ? 1 : -1) * this.speed;
    }

    draw(context) {
        context.beginPath();
        
        // Efecto Glassmorphism en el círculo: Gradiente radial
        let gradient = context.createRadialGradient(
            this.posX, this.posY, this.radius * 0.2, 
            this.posX, this.posY, this.radius
        );
        gradient.addColorStop(0, `hsla(${this.hue}, 80%, 90%, 0.6)`);
        gradient.addColorStop(1, `hsla(${this.hue}, 80%, 40%, 0.2)`);

        context.fillStyle = gradient;
        context.strokeStyle = `hsla(${this.hue}, 80%, 70%, 0.8)`;
        context.lineWidth = 1;
        
        context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
        context.fill();
        context.stroke();
        
        // Texto
        context.fillStyle = "white";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.font = "bold 14px Arial";
        context.fillText(this.text, this.posX, this.posY);
        
        context.closePath();
    }

    update(context) {
        this.draw(context);

        if (this.posX + this.radius > canvas.width || this.posX - this.radius < 0) {
            this.dx = -this.dx;
            this.posX = this.posX + this.radius > canvas.width ? canvas.width - this.radius : this.radius;
        }

        if (this.posY + this.radius > canvas.height || this.posY - this.radius < 0) {
            this.dy = -this.dy;
            this.posY = this.posY + this.radius > canvas.height ? canvas.height - this.radius : this.radius;
        }

        this.posX += this.dx;
        this.posY += this.dy;
    }
}

function init() {
    // Ajustar dimensiones del canvas
    canvas.width = parseInt(inputW.value);
    canvas.height = parseInt(inputH.value);

    arrayCircles = [];
    const num = parseInt(inputCant.value);

    for (let i = 0; i < num; i++) {
        let radius = Math.floor(Math.random() * 25 + 15);
        let x = Math.random() * (canvas.width - radius * 2) + radius;
        let y = Math.random() * (canvas.height - radius * 2) + radius;
        let speed = Math.random() * 2 + 1;
        let hue = Math.random() * 360;

        arrayCircles.push(new Circle(x, y, radius, hue, i + 1, speed));
    }
}

function animate() {
    // Usamos una limpieza con un toque de opacidad si quisieras estelas, 
    // pero para glassmorphism puro usamos clearRect:
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    arrayCircles.forEach(circle => circle.update(ctx));
    requestAnimationFrame(animate);
}

// Eventos
btnUpdate.addEventListener('click', init);
inputCant.addEventListener('input', init); // Cambio en tiempo real de cantidad

// Inicio
init();
animate();