import {Circle, Rectangle, Square, Triangle} from "./class_lib.js";

const canvas = document.getElementById("Canvas");
const ctx = canvas.getContext("2d");

const rectangle = new Rectangle(250, 350);
const square = new Square(400);
const circle = new Circle(200);
const triangle = new Triangle(250, 350);

let shapes = [rectangle, square, circle, triangle];


function print() {
    for (const shape of shapes) {
        console.log(shape.toString())
    }
}

function draw() {
    let i = 0
    let interval = setInterval(function (){
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        shapes[i].draw(ctx)
        i++;
        if(i === shapes.length) 
            clearInterval(interval);
    }, 2000)
}

print()
draw()
