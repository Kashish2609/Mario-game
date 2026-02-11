const canvas = document.getElementById("canvas");

const context = canvas.getContext('2d');

const width = window.innerWidth;
const height = window.innerHeight;
canvas.style.backgroundColor="grey";
//updating the width and height
context.canvas.width = width;
context.canvas.height = height;

for(let i=0;i<12;i++){
    for(let j=0;j<12;j++){
        if((i+j)%2==0){
            context.fillStyle="black";
        }
        else{
            context.fillStyle="white";
        }
        context.fillRect(i*50+350,j*50+15,50,50)
    }
}