# Ex.No:07 JAVASCRIPT-BASED DRAWING APPLICATION
## Date:
## AIM

To develop a JavaScript-based drawing application using HTML5 Canvas to draw shapes such as Line, Rectangle, and Circle.

## ALGORITHM

1. Create an HTML page.
2. Add a `<canvas>` element to create the drawing area.
3. Add a drop-down list to select the shape (Line, Rectangle, or Circle).
4. Obtain the canvas context using `getContext("2d")`.
5. Capture the starting coordinates when the mouse button is pressed (`mousedown`).
6. Capture the ending coordinates when the mouse button is released (`mouseup`).
7. Determine the selected shape from the drop-down list.
8. Draw the selected shape:
   - Use `moveTo()` and `lineTo()` for a line.
   - Use `strokeRect()` for a rectangle.
   - Use `arc()` for a circle.
9. Display the drawn shape on the canvas.

## PROGRAM
1.HTML
```

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Drawing Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">

        <h1>🎨 Drawing Application</h1>
        <p>Create your own drawings!</p>

        <div class="toolbar">

            <label>Shapes:</label>

            <select id="shape">
                <option value="freehand">Freehand</option>
                <option value="line">Line</option>
                <option value="rectangle">Rectangle</option>
                <option value="circle">Circle</option>
            </select>

            <label>Color:</label>
            <input type="color" id="color" value="#000000">

            <label>Line Width:</label>
            <input type="range" id="width"
                   min="1" max="20" value="3">

            <span id="widthValue">3px</span>

            <button id="erase">Eraser</button>
            <button id="clear">Clear Canvas</button>

        </div>

        <canvas id="canvas" width="800" height="450">
        </canvas>

        <p class="footer">
            Select a tool and start drawing!
        </p>

    </div>

    <script src="script.js"></script>

</body>
</html>

```
2.CSS
```

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #74ebd5, #9face6);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}

.container {
    background: white;
    padding: 25px;
    border-radius: 15px;
    width: 90%;
    max-width: 900px;
    text-align: center;
    box-shadow: 0 5px 20px rgba(0,0,0,0.2);
}

h1 {
    color: #333;
    margin-bottom: 10px;
}

p {
    color: #666;
    margin-bottom: 20px;
}

.toolbar {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 20px;
}

select, button {
    padding: 10px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
}

select {
    background: #eee;
}

input[type="color"] {
    width: 45px;
    height: 35px;
    cursor: pointer;
}

input[type="range"] {
    width: 90px;
    cursor: pointer;
}

button {
    background: #6c63ff;
    color: white;
    font-weight: bold;
}

button:hover {
    background: #483dce;
}

#clear {
    background: #ff4d4d;
}

#clear:hover {
    background: #cc0000;
}

#erase {
    background: #ff9800;
}

#erase:hover {
    background: #e68900;
}

canvas {
    border: 2px solid #333;
    background: white;
    border-radius: 8px;
    cursor: crosshair;
    width: 100%;
    height: auto;
    touch-action: none;
}

.footer {
    margin-top: 15px;
    margin-bottom: 0;
    color: #555;
}

```
3.JS
```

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

```


## OUTPUT
<img width="782" height="453" alt="image" src="https://github.com/user-attachments/assets/c351a58e-0942-4ba1-ae6d-5cb1790ee0a8" />



## RESULT

A JavaScript-based drawing application was successfully developed using HTML5 Canvas. The application enables users to draw Lines, Rectangles, and Circles interactively using mouse events.

