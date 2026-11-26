
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shape = document.getElementById("shape");
const color = document.getElementById("color");
const width = document.getElementById("width");
const widthValue = document.getElementById("widthValue");

const clear = document.getElementById("clear");
const erase = document.getElementById("erase");

let drawing = false;
let startX, startY;
let selectedShape = "freehand";
let currentColor = "#000000";
let lineWidth = 3;
let isErasing = false;

let savedImage;

// Update shape selection
shape.addEventListener("change", () => {
    selectedShape = shape.value;
    isErasing = false;
});

// Update drawing color
color.addEventListener("input", () => {
    currentColor = color.value;
    isErasing = false;
});

// Update line width
width.addEventListener("input", () => {
    lineWidth = width.value;
    widthValue.textContent = lineWidth + "px";
});

// Get mouse position
function getPosition(e) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * canvas.width / rect.width,
        y: (e.clientY - rect.top) * canvas.height / rect.height
    };
}

// Start drawing
canvas.addEventListener("pointerdown", (e) => {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);

    const pos = getPosition(e);
    startX = pos.x;
    startY = pos.y;

    savedImage = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    );

    if (selectedShape === "freehand" || isErasing) {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
    }
});

// Draw shapes
canvas.addEventListener("pointermove", (e) => {
    if (!drawing) return;

    const pos = getPosition(e);

    if (selectedShape === "freehand" || isErasing) {
        ctx.lineTo(pos.x, pos.y);
        ctx.strokeStyle = isErasing ? "white" : currentColor;
        ctx.lineWidth = isErasing ? 20 : lineWidth;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
    } else {
        ctx.putImageData(savedImage, 0, 0);

        ctx.beginPath();
        ctx.strokeStyle = currentColor;
        ctx.lineWidth = lineWidth;

        if (selectedShape === "line") {
            ctx.moveTo(startX, startY);
            ctx.lineTo(pos.x, pos.y);
        }

        else if (selectedShape === "rectangle") {
            ctx.rect(
                startX,
                startY,
                pos.x - startX,
                pos.y - startY
            );
        }

        else if (selectedShape === "circle") {
            const radius = Math.sqrt(
                Math.pow(pos.x - startX, 2) +
                Math.pow(pos.y - startY, 2)
            );

            ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        }

        ctx.stroke();
    }
});

// Stop drawing
function stopDrawing() {
    if (drawing) {
        drawing = false;
        ctx.closePath();
    }
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);
canvas.addEventListener("lostpointercapture", stopDrawing);

// Eraser button
erase.addEventListener("click", () => {
    isErasing = true;
});

// Clear canvas
clear.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});
