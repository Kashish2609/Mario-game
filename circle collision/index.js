const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");

let width = window.innerWidth;
let height = window.innerHeight;

canvas.width = width;
canvas.height = height;

canvas.style.backgroundColor = "white";

class Circle {
    constructor(x, y, r, speed = 0, isMoving = false) {
        this.x = x;
        this.y = y;
        this.r = r;
        this.speed = speed;
        this.isMoving = isMoving;
        this.dx = speed;
        this.dy = speed;
    }

    draw() {
        context.beginPath();
        context.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        context.stroke();
        context.closePath();
    }

    update() {
        if (!this.isMoving) {
            this.draw();
            return;
        }

        // Wall reflection
        if (this.x + this.r >= width || this.x - this.r <= 0) {
            this.dx = -this.dx;
        }

        if (this.y + this.r >= height || this.y - this.r <= 0) {
            this.dy = -this.dy;
        }

        this.x += this.dx;
        this.y += this.dy;

        this.draw();
    }
}

// Static circle
const staticCircle = new Circle(
    width / 2,
    height / 2,
    80,
    0,
    false
);

// Moving circle
const movingCircle = new Circle(
    100,
    100,
    30,
    3,
    true
);

// Collision detection
function checkCollision(c1, c2) {
    const dx = c1.x - c2.x;
    const dy = c1.y - c2.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance <= c1.r + c2.r) {
        c1.isMoving = false; // Stop moving circle
    }
}

function animate() {
    context.clearRect(0, 0, width, height);

    staticCircle.draw();
    movingCircle.update();

    checkCollision(movingCircle, staticCircle);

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