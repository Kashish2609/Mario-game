const canvas = document.getElementById("canvas");

const context = canvas.getContext('2d');

const width = window.innerWidth;
const height = window.innerHeight;

//updating the width and height
canvas.width = width;
canvas.height = height;

canvas.style.backgroundColor="grey";

// //to draw a line there are several methods
// // 1.beginpath()
// // 2.MoveTo()
// // 3.lineTo()
// // 4.closePath()

// context.beginPath();

// context.lineWidth=10;
// context.moveTo(100,100);//x,y //starting point of line
// context.lineTo(200,250)//x,y //end point of line
// context.strokeStyle="red";//color of outline of shape will change
// context.stroke();//actual mein line draw krega
// context.closePath();

// //DRAW RECTANGLE
// //there are 3 methods to draw rectangle in canvas
// //first method:rect()//x,y,width,height
// context.rect(400,350,40,50);
// context.stroke();

// //second method:  rectfill();
// context.fillStyle="yellow";
// context.fillRect(300,100,70,80)

// //third method:  strokeRect();
// context.strokeRect(200,300,100,100);


// //DRAW A CIRCLE
// //arc() x,y,r,starting Angle, EndAngle, bool(defines whether the circle will draw in cloclwise of anticlockwise)if false clockwise else anticlockwise
// //bydeafult its false
// context.beginPath();
// context.arc(100,300,50,0,2*Math.PI);
// context.stroke();
// context.closePath();

// //HALF CIRCLE
// context.beginPath();
// context.arc(100,500,50,0,Math.PI);
// context.stroke();
// context.closePath();

// //DRAW 10 CIRCLES AT RANDOM POSITIONS
// for(let i=0;i<10;i++){
//     context.beginPath();
//     context.strokeStyle="blue";
//     context.arc(Math.random()*width,Math.random()*height,50,0,2*Math.PI)
//     context.fillStyle="white";
//     context.fill()
//     context.stroke();
//     context.closePath();
// }

class circle{
    constructor(x,y,r,sAngle,eAngle,speed){
        this.x=x;
        this.y=y;
        this.r=r;
        this.sAngle=sAngle;
        this.eAngle=eAngle;
        this.speed=speed;
        this.dx=1*this.speed;
        this.dy=1*this.speed;
    }
    draw(){
        context.beginPath();
        context.arc(this.x,this.y,this.r,this.sAngle,this.eAngle);
        context.stroke();
        context.closePath();
    }
    update(){
        context.clearRect(0,0,width,height);
        this.draw(context);
        this.x+=this.dx;
        this.y+=this.dy;
    }
}
//draw 10 random circles
// for(let i=0;i<10;i++){
// const circle1 = new circle(Math.random()*width,Math.random()*height,60,0,2*Math.PI)//x,y,r,sAngle,eAngle
// circle1.draw();
// }

const circle1 = new circle(Math.random()*width,Math.random()*height,60,0,2*Math.PI,2)//x,y,r,sAngle,eAngle,speed
circle1.draw();

function moveCircle(){
    requestAnimationFrame(moveCircle);
    circle1.update();
}
moveCircle();