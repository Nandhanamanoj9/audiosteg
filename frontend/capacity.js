// // const audioUpload=document.getElementById("audioUpload");
// // const imageUpload=document.getElementById("imageUpload");

// // const sampleCount=document.getElementById("sampleCount");
// // const totalBitsText=document.getElementById("totalBits");
// // const imageBitsText=document.getElementById("imageBits");
// // const textCapacityText=document.getElementById("textCapacity");

// // const audioBar=document.querySelector(".audioBar");
// // const imageBar=document.querySelector(".imageBar");
// // const textBar=document.querySelector(".textBar");

// // const alertBox=document.getElementById("capacityAlert");

// // const canvas=document.getElementById("waveCanvas");
// // const ctx=canvas.getContext("2d");

// // let totalCapacityBits=0;


// // /* AUDIO LOAD */

// // audioUpload.addEventListener("change",function(){

// // const file=this.files[0];
// // const reader=new FileReader();

// // reader.onload=function(){

// // const buffer=reader.result;

// // /* remove 44 byte wav header */

// // const samples=(buffer.byteLength-44)/2;

// // sampleCount.innerText=samples.toLocaleString();

// // /* algorithm capacity */

// // const usableSamples=Math.floor(samples/10);

// // totalCapacityBits=usableSamples*2;

// // totalBitsText.innerText=
// // totalCapacityBits.toLocaleString()+" bits";

// // audioBar.style.width="100%";

// // drawWaveform(buffer);

// // updateCapacity();

// // };

// // reader.readAsArrayBuffer(file);

// // });


// // imageUpload.addEventListener("change",updateCapacity);


// // /* CAPACITY */

// // function updateCapacity(){

// // const header=72;

// // let imageBits=imageUpload.files.length?64*64*8:0;

// // imageBitsText.innerText=imageBits.toLocaleString()+" bits";

// // const remainingBits=totalCapacityBits-imageBits-header;

// // if(remainingBits<=0){

// // alertBox.innerText="⚠ Payload exceeds audio capacity";

// // textCapacityText.innerText="0";

// // imageBar.style.width="100%";
// // textBar.style.width="0%";

// // return;

// // }

// // const chars=Math.floor(remainingBits/8);
// // const words=Math.floor(chars/5);

// // textCapacityText.innerText=
// // chars.toLocaleString()+" characters / "+
// // words.toLocaleString()+" words";

// // const imgPercent=(imageBits/totalCapacityBits)*100;
// // const txtPercent=(remainingBits/totalCapacityBits)*100;

// // imageBar.style.width=imgPercent+"%";
// // textBar.style.width=txtPercent+"%";

// // alertBox.innerText="";

// // }


// // /* WAVEFORM + EMBEDDING VISUALIZATION */

// // function drawWaveform(buffer){

// // const audioCtx=new(window.AudioContext||window.webkitAudioContext)();

// // audioCtx.decodeAudioData(buffer.slice(44)).then(data=>{

// // const audioData=data.getChannelData(0);

// // canvas.width=900;
// // canvas.height=220;

// // const step=Math.ceil(audioData.length/canvas.width);
// // const amp=canvas.height/2;

// // ctx.clearRect(0,0,canvas.width,canvas.height);

// // ctx.beginPath();

// // for(let i=0;i<canvas.width;i++){

// // let min=1;
// // let max=-1;

// // for(let j=0;j<step;j++){

// // const datum=audioData[(i*step)+j];

// // if(datum<min)min=datum;
// // if(datum>max)max=datum;

// // }

// // ctx.moveTo(i,(1+min)*amp);
// // ctx.lineTo(i,(1+max)*amp);

// // }

// // ctx.strokeStyle="#888";
// // ctx.stroke();


// // /* embedding markers */

// // for(let i=0;i<canvas.width;i+=20){

// // ctx.strokeStyle="rgba(54,255,226,0.35)";
// // ctx.beginPath();
// // ctx.moveTo(i,0);
// // ctx.lineTo(i,canvas.height);
// // ctx.stroke();

// // /* random bit particles */

// // if(Math.random()>0.6){

// // ctx.fillStyle="#36ffe2";
// // ctx.font="12px monospace";

// // let bit=Math.random()>0.5?"1":"0";

// // ctx.fillText(bit,i,amp-20);

// // }

// // }


// // });
// // }
// const audioUpload = document.getElementById("audioUpload");
// const imageUpload = document.getElementById("imageUpload");

// const sampleCount = document.getElementById("sampleCount");
// const totalBitsText = document.getElementById("totalBits");
// const imageBitsText = document.getElementById("imageBits");
// const textCapacityText = document.getElementById("textCapacity");

// const audioBar = document.querySelector(".audioBar");
// const imageBar = document.querySelector(".imageBar");
// const textBar = document.querySelector(".textBar");

// const alertBox = document.getElementById("capacityAlert");
// const calcBox = document.getElementById("calcBox");

// const canvas = document.getElementById("waveCanvas");
// const ctx = canvas.getContext("2d");

// let totalCapacityBits = 0;
// let totalSamples = 0;

// /* =========================
//    AUDIO LOAD
// ========================= */

// audioUpload.addEventListener("change", function(){

// const file = this.files[0];
// if(!file) return;

// const reader = new FileReader();

// reader.onload = function(){

// const buffer = reader.result;
// const view = new DataView(buffer);

// /* WAV PARAMETERS (ACCURATE) */
// const numChannels = view.getUint16(22,true);
// const bitsPerSample = view.getUint16(34,true);

// const bytesPerSample = bitsPerSample / 8;

// /* TOTAL SAMPLES */
// totalSamples = (buffer.byteLength - 44) / (bytesPerSample * numChannels);

// sampleCount.innerText = Math.floor(totalSamples).toLocaleString();

// /* EMBEDDING RULE */
// const usableSamples = Math.floor(totalSamples / 10); // hash selection
// totalCapacityBits = usableSamples * 2; // 2 bits/sample

// totalBitsText.innerText = totalCapacityBits.toLocaleString() + " bits";

// /* BAR */
// audioBar.style.width = "100%";

// /* CALCULATION DISPLAY */
// calcBox.innerHTML = `
// <b>📊 Audio Analysis</b><br><br>

// Total Samples = <span>${Math.floor(totalSamples).toLocaleString()}</span><br>
// Usable Samples (≈10%) = <span>${usableSamples.toLocaleString()}</span><br>
// Bits per Sample = <span>2 bits</span><br><br>

// 👉 Total Capacity = <span>${totalCapacityBits.toLocaleString()} bits</span>
// `;

// drawWaveform(buffer);

// updateCapacity();

// };

// reader.readAsArrayBuffer(file);

// });

// /* =========================
//    IMAGE CHANGE
// ========================= */

// imageUpload.addEventListener("change", updateCapacity);

// /* =========================
//    CAPACITY CALCULATION
// ========================= */

// function updateCapacity(){

// const header = 72; // fixed

// let imageBits = imageUpload.files.length ? 64*64*8 : 0;

// imageBitsText.innerText = imageBits.toLocaleString() + " bits";

// /* REMAINING */
// const remainingBits = totalCapacityBits - imageBits - header;

// /* ERROR */
// if(remainingBits <= 0){

// alertBox.innerText = "⚠ Payload exceeds audio capacity";

// textCapacityText.innerText = "0";

// imageBar.style.width = "100%";
// textBar.style.width = "0%";

// /* CALC BOX */
// calcBox.innerHTML = `
// <b>⚠ Capacity Overflow</b><br><br>

// Audio Capacity = <span>${totalCapacityBits}</span> bits<br>
// Image Required = <span>${imageBits}</span> bits<br>
// Header = <span>72 bits</span><br><br>

// ❌ Not enough space
// `;

// return;
// }

// /* TEXT CAPACITY */
// const chars = Math.floor(remainingBits / 8);
// const words = Math.floor(chars / 5);

// textCapacityText.innerText =
// chars.toLocaleString()+" characters / "+
// words.toLocaleString()+" words";

// /* BARS */
// const imgPercent = (imageBits / totalCapacityBits) * 100;
// const txtPercent = (remainingBits / totalCapacityBits) * 100;

// imageBar.style.width = imgPercent + "%";
// textBar.style.width = txtPercent + "%";

// alertBox.innerText = "";

// /* =========================
//    CALCULATION PANEL
// ========================= */

// calcBox.innerHTML = `
// <b>📊 Payload Distribution</b><br><br>

// Total Capacity = <span>${totalCapacityBits.toLocaleString()}</span> bits<br>
// Header Overhead = <span>72 bits</span><br>
// Image Payload = <span>${imageBits.toLocaleString()}</span> bits<br><br>

// Remaining Capacity = <span>${remainingBits.toLocaleString()}</span> bits<br>

// 👉 Text Available = <span>${chars.toLocaleString()}</span> characters  
// (~${words.toLocaleString()} words)<br><br>

// <b>📦 Final State</b><br>
// Free Space After Embedding = <span>${remainingBits.toLocaleString()}</span> bits
// `;

// }

// /* =========================
//    WAVEFORM + VISUALIZATION
// ========================= */

// function drawWaveform(buffer){

// const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// audioCtx.decodeAudioData(buffer.slice(44)).then(data=>{

// const audioData = data.getChannelData(0);

// canvas.width = 900;
// canvas.height = 220;

// const step = Math.ceil(audioData.length / canvas.width);
// const amp = canvas.height/2;

// ctx.clearRect(0,0,canvas.width,canvas.height);

// ctx.beginPath();

// /* WAVE DRAW */
// for(let i=0;i<canvas.width;i++){

// let min = 1;
// let max = -1;

// for(let j=0;j<step;j++){

// const datum = audioData[(i*step)+j];

// if(datum < min) min = datum;
// if(datum > max) max = datum;

// }

// ctx.moveTo(i,(1+min)*amp);
// ctx.lineTo(i,(1+max)*amp);
// }

// ctx.strokeStyle="#888";
// ctx.stroke();

// /* EMBEDDING MARKERS */
// for(let i=0;i<canvas.width;i+=20){

// ctx.strokeStyle="rgba(54,255,226,0.3)";
// ctx.beginPath();
// ctx.moveTo(i,0);
// ctx.lineTo(i,canvas.height);
// ctx.stroke();

// /* BIT VISUAL */
// if(Math.random()>0.6){

// ctx.fillStyle="#36ffe2";
// ctx.font="12px monospace";

// let bit = Math.random()>0.5 ? "1":"0";

// ctx.fillText(bit,i,amp-20);
// }
// }

// });
// }
const audioUpload = document.getElementById("audioUpload");
const imageUpload = document.getElementById("imageUpload");
const textInput = document.getElementById("textInput");

const sampleCount = document.getElementById("sampleCount");
const totalBitsText = document.getElementById("totalBits");
const imageBitsText = document.getElementById("imageBits");
const textCapacityText = document.getElementById("textCapacity");

const audioBar = document.querySelector(".audioBar");
const imageBar = document.querySelector(".imageBar");
const textBar = document.querySelector(".textBar");

const alertBox = document.getElementById("capacityAlert");
const calcBox = document.getElementById("calcBox");
const finalBox = document.getElementById("finalBox");

const canvas = document.getElementById("waveCanvas");
const ctx = canvas.getContext("2d");

let totalCapacityBits = 0;
let totalSamples = 0;

/* =========================
   AUDIO LOAD
========================= */

audioUpload.addEventListener("change", function(){

const file = this.files[0];
if(!file) return;

const reader = new FileReader();

reader.onload = function(){

const buffer = reader.result;
const view = new DataView(buffer);

/* WAV DETAILS (ACCURATE) */
const numChannels = view.getUint16(22,true);
const bitsPerSample = view.getUint16(34,true);
const bytesPerSample = bitsPerSample / 8;

/* TOTAL SAMPLES */
totalSamples = (buffer.byteLength - 44) / (bytesPerSample * numChannels);

sampleCount.innerText = Math.floor(totalSamples).toLocaleString();

/* EMBEDDING LOGIC */
const usableSamples = Math.floor(totalSamples / 10);
totalCapacityBits = usableSamples * 2;

totalBitsText.innerText = totalCapacityBits.toLocaleString() + " bits";

audioBar.style.width = "100%";

/* SHOW AUDIO CALCULATION */
calcBox.innerHTML = `
<b>📊 Audio Analysis</b><br><br>

Total Samples = ${Math.floor(totalSamples).toLocaleString()}<br>
Usable Samples (10%) = ${usableSamples.toLocaleString()}<br>
Bits per Sample = 2<br><br>

👉 Capacity = ${totalCapacityBits.toLocaleString()} bits
`;

drawWaveform(buffer);

updateCapacity();

};

reader.readAsArrayBuffer(file);

});

/* =========================
   EVENTS
========================= */

imageUpload.addEventListener("change", updateCapacity);
textInput.addEventListener("input", updateCapacity);

/* =========================
   CAPACITY LOGIC
========================= */

function updateCapacity(){

const header = 72;

/* IMAGE */
let imageBits = imageUpload.files.length ? 64*64*8 : 0;

/* TEXT */
let textLength = textInput.value.length;
let textBits = textLength * 8;

/* TOTAL USED */
let usedBits = header + imageBits + textBits;
let remainingBits = totalCapacityBits - usedBits;

imageBitsText.innerText = imageBits.toLocaleString() + " bits";

/* ERROR */
if(remainingBits < 0){

alertBox.innerText = "⚠ Not enough capacity";

textCapacityText.innerText = "0";

imageBar.style.width = "100%";
textBar.style.width = "0%";

calcBox.innerHTML = `
<b>⚠ Overflow</b><br><br>

Required = ${usedBits} bits<br>
Available = ${totalCapacityBits} bits
`;

finalBox.innerHTML = `❌ Reduce image or text`;

return;
}

/* REMAINING TEXT */
const remainingChars = Math.floor(remainingBits / 8);
const words = Math.floor(remainingChars / 5);

/* UI UPDATE */
textCapacityText.innerText =
remainingChars.toLocaleString()+" characters left";

/* BARS */
imageBar.style.width = (imageBits/totalCapacityBits)*100 + "%";
textBar.style.width = (remainingBits/totalCapacityBits)*100 + "%";

/* LIVE CALCULATION */
calcBox.innerHTML = `
<b>📊 Live Embedding</b><br><br>

Total Capacity = ${totalCapacityBits.toLocaleString()} bits<br>
Header = 72 bits<br>
Image = ${imageBits.toLocaleString()} bits<br>
Text Used = ${textBits.toLocaleString()} bits<br><br>

Remaining = ${remainingBits.toLocaleString()} bits
`;

/* FINAL OUTPUT */
finalBox.innerHTML = `
📦 After Embedding:<br><br>

Remaining Space = ${remainingBits.toLocaleString()} bits<br>
≈ ${remainingChars.toLocaleString()} characters<br>
(~${words.toLocaleString()} words)
`;

alertBox.innerText = "";
}

/* =========================
   WAVEFORM
========================= */

// function drawWaveform(buffer){

// const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// audioCtx.decodeAudioData(buffer.slice(44)).then(data=>{

// const audioData = data.getChannelData(0);

// canvas.width = 900;
// canvas.height = 220;

// const step = Math.ceil(audioData.length / canvas.width);
// const amp = canvas.height/2;

// ctx.clearRect(0,0,canvas.width,canvas.height);

// ctx.beginPath();

// for(let i=0;i<canvas.width;i++){

// let min = 1;
// let max = -1;

// for(let j=0;j<step;j++){

// const datum = audioData[(i*step)+j];

// if(datum < min) min = datum;
// if(datum > max) max = datum;

// }

// ctx.moveTo(i,(1+min)*amp);
// ctx.lineTo(i,(1+max)*amp);
// }

// ctx.strokeStyle="#36ffe2";
// ctx.stroke();
function drawWaveform(buffer){

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

audioCtx.decodeAudioData(buffer).then(data => {   // ✅ FIXED

const audioData = data.getChannelData(0);

canvas.width = 900;
canvas.height = 220;

const step = Math.ceil(audioData.length / canvas.width);
const amp = canvas.height / 2;

ctx.clearRect(0,0,canvas.width,canvas.height);
ctx.beginPath();

for(let i=0;i<canvas.width;i++){

let min=1, max=-1;

for(let j=0;j<step;j++){
const datum = audioData[(i*step)+j];
if(datum<min) min=datum;
if(datum>max) max=datum;
}

ctx.moveTo(i,(1+min)*amp);
ctx.lineTo(i,(1+max)*amp);
}

ctx.strokeStyle="#36ffe2";
ctx.stroke();



/* VISUAL MARKERS */
for(let i=0;i<canvas.width;i+=20){

ctx.strokeStyle="rgba(54,255,226,0.3)";
ctx.beginPath();
ctx.moveTo(i,0);
ctx.lineTo(i,canvas.height);
ctx.stroke();

if(Math.random()>0.6){
ctx.fillStyle="#36ffe2";
ctx.font="12px monospace";
ctx.fillText(Math.random()>0.5?"1":"0",i,amp-20);
}

}

});
}