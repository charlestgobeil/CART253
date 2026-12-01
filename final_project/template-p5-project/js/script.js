/**
 * Grading Patterns
 * Charles Tremblay-Gobeil
 * 
 Click and drag mouse to draw
 Press spacebar to cycle through brushes
 Press 1, 2 or 3 to change brush color
 Press 0 to clear the canvas

 */

"use strict";
//Variables
//First set of brushes: Yellow to Red, Big to Small (grading)
let brush1 = {
    size: 30,
    fillColor: "#fff700"
};
let brush2 = {
    size: 25,
    fillColor: "#ffae00"
};
let brush3 = {
    size: 20,
    fillColor: "#ff7300"
};
let brush4 = {
    size: 15,
    fillColor: "#ff4800"
};
let brush5 = {
    size: 10,
    fillColor: "#ff0000"
};

//Second set of brushes: Green to Blue, Big to Small (grading)
let brush6 = {
    size: 30,
    fillColor: "#00ff22"
};
let brush7 = {
    size: 25,
    fillColor: "#00ff6e"
};
let brush8 = {
    size: 20,
    fillColor: "#00ffbf"
};
let brush9 = {
    size: 15,
    fillColor: "#00ddff"
};
let brush10 = {
    size: 10,
    fillColor: "#009dff"
};

//Third set of brushes: Blue to Pink, Big to Small (grading)
let brush11 = {
    size: 30,
    fillColor: "#2f00ff"
};
let brush12 = {
    size: 25,
    fillColor: "#4c00ff"
};
let brush13 = {
    size: 20,
    fillColor: "#8800ff"
};
let brush14 = {
    size: 15,
    fillColor: "#c800ff"
};
let brush15 = {
    size: 10,
    fillColor: "#ff00d9"
};

//Arrays for first, second and third set of brushes
let arrayofbrushsA = [brush1, brush2, brush3, brush4, brush5];
let arrayofbrushsB = [brush6, brush7, brush8, brush9, brush10];
let arrayofbrushsC = [brush11, brush12, brush13, brush14, brush15];

//Initial brush array
let currentBrushArray = arrayofbrushsA;
//Initial brush index within array
let currentBrush = 0;

//Arrays to hold the outline and color layers
let outlineLayers = [];
let colorLayers = [];

//Variables to hold the CURRENT outline and color layers
let currentOutlineLayer;
let currentColorLayer;

//Setup function to create canvas and white background
function setup() {

    createCanvas(500, 500);
    background(255, 255, 255);

    //Name function to create first outline layer
    createOutlineLayer();
}

//Function for creating a new outline layer and color layer, and pushing them to their respective arrays
function createOutlineLayer() {
    //Create separate graphics layers for outline and color
    //This allows the outlines to connect with each other
    currentOutlineLayer = createGraphics(width, height);
    currentColorLayer = createGraphics(width, height);
    //Push the current outline and color layers into their respective arrays
    outlineLayers.push(currentOutlineLayer);
    colorLayers.push(currentColorLayer);
}


//Draw background and then draw the outline and color layers in order
function draw() {
    background("#ffffff");
    for (let i = 0; i < outlineLayers.length; i++) {
        image(outlineLayers[i], 0, 0);
        image(colorLayers[i], 0, 0);
    }
}

//Make it so when mouse is pressed, it draws a brush segment using mouse position
function mousePressed() {
    drawBrushSegment(mouseX, mouseY, mouseX, mouseY);
}
//Make it so the mouse being dragged draws
function mouseDragged() {
    drawBrushSegment(pmouseX, pmouseY, mouseX, mouseY);
}

//This section actually draws the brush segment using the selected brush
function drawBrushSegment(x1, y1, x2, y2) {
    let brush = currentBrushArray[currentBrush];

    //Draws the outline layer with a round shape and joints, sets color and size
    currentOutlineLayer.strokeCap(ROUND);
    currentOutlineLayer.strokeJoin(ROUND);
    currentOutlineLayer.stroke("black");
    currentOutlineLayer.strokeWeight(brush.size + 12);
    //Call the function for symmetry (specific to outlines)
    drawSymmetricLines(currentOutlineLayer, x1, y1, x2, y2);

    //Draws the color layer with a round shape and joints, sets color and size
    currentColorLayer.strokeCap(ROUND);
    currentColorLayer.strokeJoin(ROUND);
    currentColorLayer.stroke(brush.fillColor);
    currentColorLayer.strokeWeight(brush.size);
    //Call the function for symmetry (specific to color)
    drawSymmetricLines(currentColorLayer, x1, y1, x2, y2);
}

//Draw symmetric brush strokes in four quadrants
function drawSymmetricLines(layer, x1, y1, x2, y2) {
    layer.line(x1, y1, x2, y2);
    layer.line(width - x1, y1, width - x2, y2);
    layer.line(x1, height - y1, x2, height - y2);
    layer.line(width - x1, height - y1, width - x2, height - y2);
}

//Function to change the array of brushes with keys 1, 2 and 3
function keyPressed() {
    if (key === "1") {
        currentBrushArray = arrayofbrushsA;
    } else if (key === "2") {
        currentBrushArray = arrayofbrushsB;
    } else if (key === "3") {
        currentBrushArray = arrayofbrushsC;
    }
    //Function to cycle through the brushes within an array by pressing spacebar
    if (keyCode === 32) {
        currentBrush = (currentBrush + 1) % currentBrushArray.length;
        createOutlineLayer();
        return false;
    }
    //Function to clean the canvas and reset the outline and colors layers by pressing 0
    if (key === "0") {
        outlineLayers = [];
        colorLayers = [];
        createOutlineLayer();
        return false;
    }
}



