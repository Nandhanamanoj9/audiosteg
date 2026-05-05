// // const text = "Audio Steganography";
// // let index = 0;

// // function typeEffect(){

// // const element = document.getElementById("typing-text");

// // if(index < text.length){
// // element.innerHTML += text.charAt(index);
// // index++;
// // setTimeout(typeEffect,120);
// // }

// // else{

// // setTimeout(()=>{
// // element.innerHTML="";
// // index=0;
// // typeEffect();
// // },2000);

// // }

// // }

// // typeEffect();/* typing animation */

// const text = "Audio Steganography";
// let i = 0;

// function type(){

// const el = document.getElementById("typing-text");

// if(i < text.length){
// el.innerHTML += text.charAt(i);
// i++;
// setTimeout(type,100);
// }

// else{
// setTimeout(()=>{
// el.innerHTML="";
// i=0;
// type();
// },2000);
// }

// }

// type();


// /* AUDIO WAVE BACKGROUND */

// const canvas = document.getElementById("waveCanvas");
// const ctx = canvas.getContext("2d");

// canvas.width = window.innerWidth;
// canvas.height = window.innerHeight;

// function drawWave(){

// ctx.clearRect(0,0,canvas.width,canvas.height);

// ctx.beginPath();

// for(let x=0; x<canvas.width; x++){

// let y = canvas.height/2 +
// Math.sin(x*0.02 + Date.now()*0.002)*50;

// ctx.lineTo(x,y);

// }

// ctx.strokeStyle = "#00ffc3";
// ctx.lineWidth = 2;
// ctx.stroke();

// requestAnimationFrame(drawWave);

// }

// drawWave();
/* TYPING TEXT */

const text="Audio Steganography";
let i=0;

function type(){

const el=document.getElementById("typing-text");

if(i<text.length){
el.innerHTML+=text.charAt(i);
i++;
setTimeout(type,90);
}

else{

setTimeout(()=>{
el.innerHTML="";
i=0;
type();
},2000);

}

}

type();


/* WAVE ANIMATION */

const canvas=document.getElementById("waveCanvas");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

function drawWave(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.beginPath();

for(let x=0;x<canvas.width;x++){

let y=
canvas.height/2+
Math.sin(x*0.012+Date.now()*0.003)*80;

ctx.lineTo(x,y);

}

ctx.strokeStyle="#36ffe2";
ctx.lineWidth=3;
ctx.stroke();

requestAnimationFrame(drawWave);

}

drawWave();
const visualizer=document.getElementById("visualizer");
const vctx=visualizer.getContext("2d");

visualizer.width=window.innerWidth;
visualizer.height=window.innerHeight;

let bars=120;

function drawVisualizer(){

vctx.clearRect(0,0,visualizer.width,visualizer.height);

let barWidth=visualizer.width/bars;

for(let i=0;i<bars;i++){

let height=Math.random()*120;

let x=i*barWidth;
let y=visualizer.height-height;

vctx.fillStyle="rgba(0,255,195,0.35)";

vctx.fillRect(x,y,barWidth-2,height);

}

requestAnimationFrame(drawVisualizer);

}

drawVisualizer();
const transmitBtn=document.getElementById("transmitBtn");
const status=document.getElementById("transmitStatus");

transmitBtn.addEventListener("click",function(){

status.style.opacity=1;

status.innerText="Preparing audio carrier...";

setTimeout(()=>{
status.innerText="Encrypting payload...";
},1200);

setTimeout(()=>{
status.innerText="Embedding secret data into audio...";
},2400);

setTimeout(()=>{
status.innerText="Secure transmission ready ✔";
},3600);

});