let sizeW, sizeH, numShapes, x, y;

function setup() {
  createCanvas(400, 400);
  
  rectMode(CENTER);
  numShapes = 29;
  sizeW = width/numShapes;
  sizeH = height/numShapes;
  
  x = width/2;
  y = height/2;
  
}

function draw() {
  background(255);
 
  for(i = numShapes; i > 0; i--) 
    {
      let offSetX = -3;
      let offSetY = 10;
      fill('cyan');
      strokeWeight(2);
      rect(x+offSetX*i,y+offSetY*i,sizeW*i,sizeH*i);
    } 
}
