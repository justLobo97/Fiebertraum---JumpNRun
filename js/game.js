let canvas;
let ctx;
let character = new Image();

function init() {
    canvas = document.getElementById("canvas");
    ctx = canvas.getContext("2d");

    character.src = '../assets/alice/run/run_00.png'
   
    ctx.drawImage(character, 20, 20, 50, 150);
}