
document.getElementById("code").textContent = "125";

const canvas = document.getElementById("scratch-pad");
canvas.width = card.offsetWidth;
canvas.height = card.offsetHeight;

const ctx = canvas.getContext("2d");


ctx.fillStyle = "#8f8a8a";

ctx.fillRect(0, 0, canvas.width, canvas.height);

let isDrawing = false;

canvas.addEventListener("mousemove", (e) => {
isDrawing = true;
scratch(e);
});
canvas.addEventListener("touchstart", (e) => {
isDrawing = true;
scratch(e.touches[0]);
});
canvas.addEventListener("touchmove", (e) => {
      if (isDrawing) {
      scratch(e.touches[0]);
    }
});

function scratch(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2, false);
    ctx.fill();
  }
document.getElementById("code-2").textContent = "127";
const canvasTwo = document.getElementById("scratch-pad-2");
canvasTwo.width = cardTwo.offsetWidth;
canvasTwo.height = cardTwo.offsetHeight;
const ctxTwo = canvasTwo.getContext("2d");
ctxTwo.fillStyle = "#8f8a8a";
ctxTwo.fillRect(0, 0, canvasTwo.width, canvasTwo.height);
let isDrawingTwo = false;

canvasTwo.addEventListener("mousemove", (e) => {
isDrawingTwo = true;
scratchTwo(e);
});
canvasTwo.addEventListener("touchstart", (e) => {
isDrawingTwo = true;
scratchTwo(e.touches[0]);
});
canvasTwo.addEventListener("touchmove", (e) => {
      if (isDrawingTwo) {
      scratchTwo(e.touches[0]);
    }
});

function scratchTwo(e) {
    const rect = canvasTwo.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctxTwo.globalCompositeOperation = "destination-out";
    ctxTwo.beginPath();
    ctxTwo.arc(x, y, 20, 0, Math.PI * 2, false);
    ctxTwo.fill();
  }