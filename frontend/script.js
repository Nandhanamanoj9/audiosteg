// // document.getElementById("form").onsubmit = async function(e){
// //   e.preventDefault();

// //   const status = document.getElementById("status");
// //   status.innerText = "Processing...";

// //   const data = new FormData(this);
  

// //   try {
// //     const res = await fetch("http://127.0.0.1:5000/embed", {
// //       method: "POST",
// //       body: data
// //     });

// //     if (!res.ok) {
// //       status.innerText = "Server error";
// //       return;
// //     }

// //     const blob = await res.blob();

// //     if (blob.size === 0) {
// //       status.innerText = "No file received";
// //       return;
// //     }

// //     const url = window.URL.createObjectURL(blob);
// //     const a = document.createElement("a");
// //     document.body.appendChild(a);
// //     a.style.display = "none";
// //     a.href = url;
// //     a.download = "stego.wav";
// //     a.click();

// //     window.URL.revokeObjectURL(url);
// //     a.remove();

// //     status.innerText = "Download completed ✔";

// //   } catch (err) {
// //     status.innerText = "Download failed";
// //   }
// // };
// document.getElementById("form").onsubmit = async function(e){
//   e.preventDefault();

//   const status = document.getElementById("status");
//   const loader = document.getElementById("loader");

//   loader.style.display = "block";   // show spinner
//   status.innerText = "Processing...";

//   const data = new FormData(this);

//   try {
//     const res = await fetch("http://127.0.0.1:5000/embed", {
//       method: "POST",
//       body: data
//     });

//     if (!res.ok) {
//       loader.style.display = "none";
//       status.innerText = "Server error";
//       return;
//     }

//     const blob = await res.blob();

//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "stego.wav";
//     a.click();

//     loader.style.display = "none";   // hide spinner
//     status.innerText = "Download completed ✔";

//   } catch (err) {
//     loader.style.display = "none";
//     status.innerText = "Download failed";
//   }
// };
document.getElementById("form").onsubmit = async function(e){

e.preventDefault();

const status = document.getElementById("status");
const loaderBar = document.querySelector(".loader-bar");

loaderBar.style.display = "block";
status.innerText = "Processing...";

const data = new FormData(this);

try{

const res = await fetch("http://127.0.0.1:5000/embed",{
method:"POST",
body:data
});

if(!res.ok){
loaderBar.style.display="none";
status.innerText="Server error";
return;
}

const blob = await res.blob();

if(blob.size===0){
loaderBar.style.display="none";
status.innerText="No file received";
return;
}

const url = URL.createObjectURL(blob);

const a = document.createElement("a");

a.href = url;
a.download = "stego.wav";

document.body.appendChild(a);
a.click();

a.remove();

/* revoke later so download works */
setTimeout(()=>{
URL.revokeObjectURL(url);
},5000);

loaderBar.style.display="none";
status.innerText="Download completed ✔";

}

catch(err){

loaderBar.style.display="none";
status.innerText="Download failed";

}

};



/* SECRET KEY STRENGTH CHECKER */

const keyInput=document.getElementById("secretKey");
const strengthBar=document.getElementById("strengthBar");
const strengthText=document.getElementById("strengthText");

keyInput.addEventListener("input",function(){

let key=keyInput.value;
let strength=0;

if(key.length>5) strength++;
if(/[A-Z]/.test(key)) strength++;
if(/[0-9]/.test(key)) strength++;
if(/[^A-Za-z0-9]/.test(key)) strength++;

if(strength<=1){

strengthBar.style.width="30%";
strengthBar.style.background="red";
strengthText.innerText="Weak Key";

}

else if(strength==2){

strengthBar.style.width="60%";
strengthBar.style.background="orange";
strengthText.innerText="Medium Strength";

}

else{

strengthBar.style.width="100%";
strengthBar.style.background="#00ffc3";
strengthText.innerText="Strong Secure Key";

}

});