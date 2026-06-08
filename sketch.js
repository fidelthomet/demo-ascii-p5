let video;

let charWidth;
let charHeight;

let verticalOffset;

let rows;
let cols;

let charSet = "Ñ@#W$9876543210?!abc;:+=-,._ ";
// let charSet = '█'

function setup() {
  createCanvas(windowWidth, windowHeight);

  textFont("monospace");

  video = createCapture(VIDEO);
  video.hide();

  textSize(10);

  let bounds = fontBounds("m", 0, 0);

  charWidth = bounds.w;
  charHeight = bounds.h;
  verticalOffset = bounds.y;

  cols = floor(width / charWidth);
  rows = floor(height / charHeight);

  video.size(cols, rows);
  noSmooth();
}

function draw() {
  background(255);

  let xOffset = width - cols * charWidth;
  let yOffset = height - rows * charHeight;

  translate(xOffset / 2, yOffset / 2);

  // image(video, 0, 0, cols * charWidth, rows * charHeight)

  translate(0, -verticalOffset);

  video.loadPixels();

  for (let i = 0; i < video.pixels.length; i += 4) {
    let r = video.pixels[i];
    let g = video.pixels[i + 1];
    let b = video.pixels[i + 2];

    let x = ((i / 4) % cols) * charWidth;
    let y = floor(i / 4 / cols) * charHeight;

    let c = color(r, g, b);

    let bright = brightness(c);
    
    let fillColor = d3.interpolatePuBuGn(1 - bright / 100)
    
    fill(fillColor)
    

    let charIndex = floor(map(bright, 0, 100.1, 0, charSet.length));

    //     let charIndexRed = floor(map(r, 0, 255.1, 0, charSet.length))
    //     let charIndexBlue = floor(map(b, 0, 255.1, 0, charSet.length))

    text(charSet[charIndex], x, y);

    //     fill('#F00')
    //     text(charSet[charIndexRed], x, y)

    //     fill('#00F')
    //     text(charSet[charIndexBlue], x, y)
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  cols = floor(width / charWidth);
  rows = floor(height / charHeight);

  video.size(cols, rows);
}
