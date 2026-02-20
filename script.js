document.getElementById("code-one").textContent = "125 : 127";
document.getElementById("code-two").textContent = "127";

const canvasOne = document.getElementById("scratch-pad-one");
const canvasTwo = document.getElementById("scratch-pad-two");
canvasOne.width = cardOne.offsetWidth;
canvasOne.height = cardOne.offsetHeight;

canvasTwo.width = cardTwo.offsetWidth;
canvasTwo.height = cardTwo.offsetHeight;

const ctxOne = canvasOne.getContext("2d");
const ctxTwo = canvasOne.getContext("2d");


ctxOne.fillStyle = "#7b7a7a";
ctxTwo.fillStyle = "#7b7a7a";
ctxOne.fillRect(0, 0, canvasOne.width, canvasOne.height);
ctxTwo.fillRect(0, 0, canvasTwo.width, canvasTwo.height);

let isDrawing = false;

canvasOne.addEventListener("mousemove", (e) => {
isDrawing = true;
scratch(e);
});
canvasOne.addEventListener("touchstart", (e) => {
isDrawing = true;
scratch(e.touches[0]);
});
canvasOne.addEventListener("touchmove", (e) => {
    if (isDrawing) {
      scratch(e.touches[0]);
    }
});

canvasTwo.addEventListener("mousemove", (e) => {
isDrawing = true;
scratch(e);
});
canvasTwo.addEventListener("touchstart", (e) => {
isDrawing = true;
scratch(e.touches[0]);
});
canvasTwo.addEventListener("touchmove", (e) => {
    if (isDrawing) {
      scratch(e.touches[0]);
    }
});

function scratch(e) {
    const rectOne = canvasOne.getBoundingClientRect();
    const xOne = e.clientX - rectOne.left;
    const yOne = e.clientY - rectOne.top;
    const rectTwo = canvasTwo.getBoundingClientRect();
    const xTwo = e.clientX - rectTwo.left;
    const yTwo = e.clientY - rectTwo.top;
    ctxOne.globalCompositeOperation = "destination-out";
    ctxTwo.globalCompositeOperation = "destination-out";
    ctxOne.beginPath();
    ctxTwo.beginPath();
    ctxOne.arc(xOne, yOne, 20, 0, Math.PI * 2, false);
    ctxOne.fill();
    ctxTwo.arc(xTwo, yTwo, 20, 0, Math.PI * 2, false);
    ctxTwo.fill();
  }