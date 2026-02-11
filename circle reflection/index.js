const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");

let width = window.innerWidth;
let height = window.innerHeight;

canvas.width = width;
canvas.height = height;

canvas.style.backgroundColor = "white";

class Circle {
    constructor(x, y, r, speed, number) {
        this.x = x;
        this.y = y;
        this.r = r;
        this.speed = speed;
        this.number = number;
        this.dx = speed;
        this.dy = speed;
    }

    draw() {
        // Draw circle
        context.beginPath();
        context.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        context.stroke();
        context.closePath();

        // Draw number inside circle
        context.font = "30px Arial";
        context.fillStyle = "black";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(this.number, this.x, this.y);
    }

    update() {
        let reflected = false;

        // Right wall
        if (this.x + this.r >= width) {
            this.x = width - this.r;
            this.dx = -this.dx;
            reflected = true;
        }

        // Left wall
        if (this.x - this.r <= 0) {
            this.x = this.r;
            this.dx = -this.dx;
            reflected = true;
        }

        // Bottom wall
        if (this.y + this.r >= height) {
            this.y = height - this.r;
            this.dy = -this.dy;
            reflected = true;
        }

        // Top wall
        if (this.y - this.r <= 0) {
            this.y = this.r;
            this.dy = -this.dy;
            reflected = true;
        }

        if (reflected) {
            this.number++;
        }

        this.x += this.dx;
        this.y += this.dy;

        this.draw();
    }
}

const circle1 = new Circle(
    Math.random() * width,
    Math.random() * height,
    60,
    3,
    1
);

function animate() {
    context.clearRect(0, 0, width, height);
    circle1.update();
    requestAnimationFrame(animate);
}

animate();

// Resize support
window.addEventListener("resize", () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
});