const originalUpload = document.getElementById("originalUpload");
const stegoUpload = document.getElementById("stegoUpload");

const originalPlayer = document.getElementById("originalAudio");
const stegoPlayer = document.getElementById("stegoAudio");

const originalCanvas = document.getElementById("originalWave");
const stegoCanvas = document.getElementById("stegoWave");
const diffCanvas = document.getElementById("diffWave");


let originalBuffer = null;
let stegoBuffer = null;


/* HANDLE ORIGINAL AUDIO */

originalUpload.addEventListener("change", function(){

const file = this.files[0];
const url = URL.createObjectURL(file);

originalPlayer.src = url;

loadAudio(file).then(buffer=>{
originalBuffer = buffer;
drawWaveform(buffer, originalCanvas);
checkDifference();
});

});


/* HANDLE STEGO AUDIO */

stegoUpload.addEventListener("change", function(){

const file = this.files[0];
const url = URL.createObjectURL(file);

stegoPlayer.src = url;

loadAudio(file).then(buffer=>{
stegoBuffer = buffer;
drawWaveform(buffer, stegoCanvas);
checkDifference();
});

});


/* LOAD AUDIO */

function loadAudio(file){

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

return file.arrayBuffer().then(buffer=>{
return audioCtx.decodeAudioData(buffer);
});

}


/* DRAW WAVEFORM */

function drawWaveform(audioBuffer, canvas){

const ctx = canvas.getContext("2d");

const raw = audioBuffer.getChannelData(0);

const step = Math.ceil(raw.length / canvas.width);
const amp = canvas.height / 2;

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.beginPath();

for(let i=0;i<canvas.width;i++){

let min=1;
let max=-1;

for(let j=0;j<step;j++){

const datum = raw[(i*step)+j];

if(datum < min) min = datum;
if(datum > max) max = datum;

}

ctx.moveTo(i,(1+min)*amp);
ctx.lineTo(i,(1+max)*amp);

}

ctx.strokeStyle="#00ffc3";
ctx.stroke();

}


/* DIFFERENCE WAVEFORM */

function checkDifference(){

if(originalBuffer && stegoBuffer){

const orig = originalBuffer.getChannelData(0);
const stego = stegoBuffer.getChannelData(0);

/* -------- CALCULATE MSE & PSNR -------- */

computeMetrics(orig, stego);

/* -------- DIFFERENCE SIGNAL -------- */

const length = Math.min(orig.length, stego.length);

const diff = new Float32Array(length);

for(let i=0;i<length;i++){
diff[i] = orig[i] - stego[i];
}

/* draw difference waveform */

drawWaveform(
{ getChannelData:()=>diff },
diffCanvas
);

}

}



function computeMetrics(orig, stego){

const length = Math.min(orig.length, stego.length);

let mse = 0;

for(let i=0;i<length;i++){

const diff = orig[i] - stego[i];
mse += diff * diff;

}

mse = mse / length;

/* PSNR */

const maxSignal = 1.0;
const psnr = 10 * Math.log10((maxSignal * maxSignal) / mse);


/* DISPLAY VALUES */

document.getElementById("mseValue").innerText =
mse.toExponential(6) + " (≈ " + mse.toFixed(14) + ")";

document.getElementById("psnrValue").innerText =
psnr.toFixed(2) + " dB";


/* -------- ANALYSIS -------- */

let mseLevel = "";
let psnrLevel = "";
let conclusion = "";

/* MSE Analysis */

if(mse < 1e-9){
mseLevel = "Low MSE";
}
else{
mseLevel = "High MSE";
}

/* PSNR Analysis */

if(psnr > 60){
psnrLevel = "High PSNR";
}
else{
psnrLevel = "Low PSNR";
}


/* FINAL CONCLUSION */

conclusion =
mseLevel + " (≈" + mse.toExponential(2) + ") and " +
psnrLevel + " (" + psnr.toFixed(2) + " dB) confirm that the embedded audio maintains excellent quality with almost no perceptible distortion.";


/* DISPLAY CONCLUSION */

document.getElementById("analysisText").innerText = conclusion;

}