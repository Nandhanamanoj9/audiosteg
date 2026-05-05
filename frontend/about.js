/* TRANSMITTER SIMULATION */

const btn = document.getElementById("transmitBtn");
const status = document.getElementById("transmitStatus");

btn.addEventListener("click",()=>{

status.innerText="Preparing audio carrier...";

setTimeout(()=>{
status.innerText="Encoding secret payload...";
},1200);

setTimeout(()=>{
status.innerText="Applying key-based embedding...";
},2400);

setTimeout(()=>{
status.innerText="Secure transmission ready ✔";
},3600);

});


/* AUDIO WAVE ANIMATION */

const canvas = document.getElementById("waveAnimation");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = 250;

function drawWave(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.beginPath();

for(let x=0;x<canvas.width;x++){

let y =
canvas.height/2 +
Math.sin(x*0.02 + Date.now()*0.004)*40;

ctx.lineTo(x,y);

/* simulated hidden bits */

if(x % 120 === 0){

ctx.fillStyle="#36ffe2";

let bit = Math.random()>0.5 ? "1":"0";

ctx.fillText(bit,x,y-10);

}

}

ctx.strokeStyle="#36ffe2";
ctx.lineWidth=2;
ctx.stroke();

requestAnimationFrame(drawWave);

}

drawWave();