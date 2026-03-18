const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Elementos de la Interfaz
const inputCant = document.getElementById("cantidad");
const inputW = document.getElementById("inputWidth");
const inputH = document.getElementById("inputHeight");
const btnUpdate = document.getElementById("btnUpdate");
const btnLanzar = document.getElementById("btnLanzar");
const selectEfecto = document.getElementById("selectEfecto");

// Constantes de Física
const GRAVEDAD = 0.35;
const FRICCION_SUELO = 0.75; // Rebote (pierde 25% energía)
const FRICCION_AIRE = 0.99;  // Resistencia lateral

let arrayCircles = [];

class Circle {
    constructor(x, y, radius, hue, text, dx, dy) {
        this.posX = x;
        this.posY = y;
        this.radius = radius;
        this.hue = hue;
        this.text = text;
        this.dx = dx;
        this.dy = dy;
    }

    draw(context) {
        context.beginPath();
        
        // Efecto Glassmorphism Radial
        let gradient = context.createRadialGradient(
            this.posX, this.posY, this.radius * 0.1, 
            this.posX, this.posY, this.radius
        );
        gradient.addColorStop(0, `hsla(${this.hue}, 80%, 90%, 0.7)`);
        gradient.addColorStop(0.5, `hsla(${this.hue}, 80%, 50%, 0.3)`);
        gradient.addColorStop(1, `hsla(${this.hue}, 80%, 20%, 0.1)`);

        context.fillStyle = gradient;
        context.strokeStyle = `hsla(${this.hue}, 100%, 80%, 0.6)`;
        context.lineWidth = 1.5;
        
        context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2);
        context.fill();
        context.stroke();
        
        // Texto Central
        context.fillStyle = "rgba(255,255,255,0.8)";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.font = "bold 12px Arial";
        context.fillText(this.text, this.posX, this.posY);
        
        context.closePath();
    }

    update(context) {
        // --- Lógica de Gravedad ---
        if (this.posY + this.radius + this.dy < canvas.height) {
            this.dy += GRAVEDAD;
        } else {
            // Rebote en el suelo
            this.dy = -this.dy * FRICCION_SUELO;
            this.posY = canvas.height - this.radius;
            // Fricción al rodar
            this.dx *= 0.98;
        }

        // --- Rebote Paredes Laterales ---
        if (this.posX + this.radius + this.dx > canvas.width || this.posX - this.radius + this.dx < 0) {
            this.dx = -this.dx * 0.8; // Pierde un poco de fuerza al chocar lateralmente
            this.posX = this.posX + this.radius > canvas.width ? canvas.width - this.radius : this.radius;
        }

        // --- Rebote Techo ---
        if (this.posY - this.radius < 0) {
            this.dy = -this.dy * FRICCION_SUELO;
            this.posY = this.radius;
        }

        // Detener si el movimiento es casi nulo
        if (Math.abs(this.dy) < 0.2 && this.posY + this.radius >= canvas.height) this.dy = 0;
        if (Math.abs(this.dx) < 0.05) this.dx = 0;

        // Actualizar coordenadas
        this.posX += this.dx;
        this.posY += this.dy;

        this.draw(context);
    }
}

function initCanvas() {
    canvas.width = parseInt(inputW.value);
    canvas.height = parseInt(inputH.value);
    arrayCircles = []; // Limpia la escena
}

function lanzar() {
    const efecto = selectEfecto.value;
    const num = parseInt(inputCant.value);
    
    // No borramos el array completo si queremos "acumular" lanzamientos, 
    // pero para este ejemplo lo limpiaremos:
    arrayCircles = []; 

    for (let i = 0; i < num; i++) {
        let r = Math.floor(Math.random() * 15 + 15);
        let x, y, dx, dy;
        let powerX = Math.random() * 12 + 5;
        let powerY = Math.random() * 10 + 2;

        switch (efecto) {
            case 'top-left':
                x = r; y = r; dx = powerX; dy = powerY; break;
            case 'top-right':
                x = canvas.width - r; y = r; dx = -powerX; dy = powerY; break;
            case 'bottom-left':
                x = r; y = canvas.height - r; dx = powerX; dy = -powerY * 2; break;
            case 'bottom-right':
                x = canvas.width - r; y = canvas.height - r; dx = -powerX; dy = -powerY * 2; break;
            case 'top-center':
                x = canvas.width / 2; y = r; dx = (Math.random() - 0.5) * 15; dy = powerY; break;
            case 'bottom-center':
                x = canvas.width / 2; y = canvas.height - r; dx = (Math.random() - 0.5) * 15; dy = -powerY * 3; break;
        }

        let hue = Math.random() * 360;
        arrayCircles.push(new Circle(x, y, r, hue, i + 1, dx, dy));
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    arrayCircles.forEach(circle => circle.update(ctx));
    requestAnimationFrame(animate);
}

// Listeners
btnUpdate.addEventListener('click', initCanvas);
btnLanzar.addEventListener('click', lanzar);

// Configuración inicial
initCanvas();
animate();