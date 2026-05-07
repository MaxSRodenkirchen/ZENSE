let checkBG;
let sliderBgHue, sliderBgSat, sliderBgBri;
let checkBgHue, checkBgSat, checkBgBri;
let bgHue, bgSat, bgBri;
let bgHueCount = 0;
let bgSatCount = 0;
let bgBriCount = 0;

let checkStroke;
let strokeWeightAmount, checkStrokeWeightAuto;
let strokeWeigthCount = 0;
let sliderStrokeHue, sliderStrokeSat, sliderStrokeBri, sliderStrokeAlpha;
let checkStrokeHue, checkStrokeSat, checkStrokeBri, checkStrokeAlpha;
let strokeHue, strokeSat, strokeBri, strokeAlpha;
let strokeHueCount = 0;
let strokeSatCount = 0; 
let strokeBriCount = 0; 
let strokeAlphaCount = 0;

let checkFill;
let sliderFillHue, sliderFillSat, sliderFillBri, sliderFillAlpha;
let checkFillHue, checkFillSat, checkFillBri, checkFillAlpha;
let fillHue, fillSat, fillBri, fillAlpha;
let fillHueCount = 0;
let fillSatCount = 0; 
let fillBriCount = 0; 
let fillAlphaCount = 0;

let sliderSize;
let sizeCount;
let size;
let checkScaleAuto;
let scaleAutoCount = 0;

let loopArray =[];
let loopArrayAmount = 200;

let totalShapes;
let checkShapeRepeat;

let sliderRotate;
let sliderRotateAuto;
let rotateAutoAmount = 0;

let positionX, sliderPositionX, checkPositionXAuto;
let positionXCount = 0;
let positionY, sliderPositionY, checkPositionYAuto;
let positionYCount = 0;

let selectShape;


let canvasXY= 700;
let halfCanvas;
let sliderFirstCol = canvasXY +150
let sliderSecondCol = sliderFirstCol +190
let sliderFirstRow = 50;
let paintMode;
let saveImage;

let buttonStartRecord;
let startRecord = false;
let loopRecord = false;
let buttonEndRecord;
let endRecord = false;
let recordText;
let recordFrameCount = 0;
let recordTotalFrames = 60 * 1;

var song;
let sliderVolume;

let canvasForPosition;
let canvasPadding;

let totalLines = 34;

let test = 0;

//=============== For Interaction
let labels = [];
let labels2 = [];
let menu = [];
let templates = [];
let sliders;
let txt, txt2, txt3, txt4, txt5;
let xPos = 20;
let yPos = 200;
let padding = 20;
let paddingTop, paddingBottom;
let lineHeight = 22;



function setup() {

  canvasXY = windowHeight/100*94;
  canvasForPosition = createCanvas(canvasXY, canvasXY);
  canvasForPosition.parent('#canvas');
  colorMode(HSB);


  //================================================= SLIDERS

  sliderVolume = createSlider(0,1,0.5,0.0001);
  selectShape=createSelect('Change Shape');
    selectShape.option('Circle');
    selectShape.option('Oval');
    selectShape.option('Semicircle');
    selectShape.option('Line');
    selectShape.option('Square');
    selectShape.option('Rhombus');
    selectShape.option('Rectangle');
    selectShape.option('Trapezoid');
    selectShape.option('Parallelogram');
    selectShape.option('Cross');
    selectShape.option('Triangle');
    selectShape.option('Star');
    selectShape.option('Pentagon');
    selectShape.option('Hexagon');
    selectShape.option('Octagon');
    selectShape.selected('Circle');
  sliderSize = createSlider(10, height,height/2,0.00001);
  sliderRotate = createSlider(0, 360,180,0.01);
  sliderRotateAuto = createSlider(0,25,12.5,0.01);
  sliderBgHue = createSlider(0,360,180)
  sliderBgSat = createSlider(0,100,50)
  sliderBgBri = createSlider(0,100,50)
  sliderStrokeAmount = createSlider(0,0.5,0.25,0.0001)
  sliderStrokeHue = createSlider(0,360,180);
  sliderStrokeSat = createSlider(0,100,50);
  sliderStrokeBri = createSlider(0,100,50);
  sliderStrokeAlpha = createSlider(0,1,0.5,0.0001);
  sliderFillHue = createSlider(0,360,180);
  sliderFillSat = createSlider(0,100,50);
  sliderFillBri = createSlider(0,100,50);
  sliderFillAlpha = createSlider(0,1,0.5,0.0001);
  sliderPositionX = createSlider(0, 1, 0.5,  0.05)
  sliderPositionY = createSlider(0, 1, 0.5, 0.05)

  //=================================================CHECKBOXES
  checkShapeRepeat = createCheckbox(' Repeat', false);
  checkScaleAuto = createCheckbox(' Automate', false);
  checkBG = createCheckbox (' Enable',false);
  checkBgHue = createCheckbox(' Automate', false)
  checkBgSat = createCheckbox(' Automate', false)
  checkBgBri = createCheckbox(' Automate', false)
  checkStroke = createCheckbox(' Enable', false);
  checkStrokeWeightAuto = createCheckbox(' Automate', false)
  checkStrokeHue = createCheckbox(' Automate', false);
  checkStrokeSat = createCheckbox(' Automate');
  checkStrokeBri = createCheckbox(' Automate');
  checkStrokeAlpha = createCheckbox(' Automate');
  checkFill = createCheckbox(' Enable', false)
  checkFillHue = createCheckbox(' Automate', false);
  checkFillSat = createCheckbox(' Automate');
  checkFillBri = createCheckbox(' Automate');
  checkFillAlpha = createCheckbox(' Automate',false);
  checkPositionXAuto = createCheckbox(' Automate', false)
  checkPositionYAuto = createCheckbox(' Automate', false);
  paintMode = createCheckbox(' PAINT MODE', false);
 
 
  saveImage = createButton('Save Image');
  buttonStartRecord = createButton('Start Videorecord');
  buttonEndRecord = createButton('End Videorecord');
  recordText = select('#l32');

  //=================================================POSITION SLIDERS
  sliderVolume.parent('#0');
  selectShape.parent('#2');
  sliderSize.parent('#4');  
  sliderRotate.parent('#6');
  sliderRotateAuto.parent('#7');
  sliderBgHue.parent('#10');
  sliderBgSat.parent('#11');
  sliderBgBri.parent('#12');
  sliderStrokeAmount.parent('#15');
  sliderStrokeHue.parent('#16');
  sliderStrokeSat.parent('#17');
  sliderStrokeBri.parent('#18');
  sliderStrokeAlpha.parent('#19')
  sliderFillHue.parent('#22');
  sliderFillSat.parent('#23');
  sliderFillBri.parent('#24');
  sliderFillAlpha.parent('#25');
  sliderPositionX.parent('#27');
  sliderPositionY.parent('#28');
  //=================================================POSITION CHECKBOXES
  checkShapeRepeat.parent('#c2');
  checkScaleAuto.parent('#c4');
  checkBG.parent('#c9');
  checkBgHue.parent('#c10');
  checkBgSat.parent('#c11');
  checkBgBri.parent('#c12');
  checkStroke.parent('#c14');
  checkStrokeWeightAuto.parent('#c15');
  checkStrokeHue.parent('#c16');
  checkStrokeSat.parent('#c17');
  checkStrokeBri.parent('#c18');
  checkStrokeAlpha.parent('#c19');
  checkFill.parent('#c21');
  checkFillHue.parent('#c22');
  checkFillSat.parent('#c23');
  checkFillBri.parent('#c24');
  checkFillAlpha.parent('#c25');
  checkPositionXAuto.parent('#c27');
  checkPositionYAuto.parent('#c28');

  paintMode.parent('#c30');
  saveImage.parent('#30');
  buttonStartRecord.parent('#32');
  buttonEndRecord.parent('#c32');

  //=================================================MOUSE OVER ACTIONS

  paddingTop = height / 100 * 10;
  paddingBottom = height / 100 * 85; 

  textFont('Trebuchet MS');



  labels = selectAll('.label p');
  labels2 = selectAll('.sliderP')
  menu = selectAll('.menu h2');
  templates = selectAll('.sidebarleft h3, img');

  for( let i = 0; i<menu.length; i++){
    menu[i].mouseOver(showMenu);
  }
  for( let i = 0; i<templates.length; i++){
    templates[i].mouseOver(showTemp);
  }  
  for( let i = 0; i<labels.length; i++){
    print(i + " = "+labels[i].html())
  }
  


  menu[0].mouseOver(showMenu);

  labels[0].mouseOver(showVolume);
  sliderVolume.mouseOver(showVolume);

  labels[2].mouseOver(showShape);
  selectShape.mouseOver(showShape);
  checkShapeRepeat.mouseOver(showShape);

  labels[4].mouseOver(showSize);
  sliderSize.mouseOver(showSize);
  checkScaleAuto.mouseOver(showSize);

  labels[6].mouseOver(showRot);
  sliderRotate.mouseOver(showRot);
  labels[7].mouseOver(showRot);
  sliderRotateAuto.mouseOver(showRot);

  labels2[0].mouseOver(showBg);
  labels[10].mouseOver(showBg);
  labels[11].mouseOver(showBg);
  labels[12].mouseOver(showBg);
  sliderBgHue.mouseOver(showBg);
  sliderBgSat.mouseOver(showBg);
  sliderBgBri.mouseOver(showBg);
  checkBG.mouseOver(showBg);
  checkBgHue.mouseOver(showBg);
  checkBgSat.mouseOver(showBg);
  checkBgBri.mouseOver(showBg);

  labels2[1].mouseOver(showStroke);
  labels[15].mouseOver(showStroke);
  labels[16].mouseOver(showStroke);
  labels[17].mouseOver(showStroke);
  labels[18].mouseOver(showStroke);
  labels[19].mouseOver(showStroke);
  sliderStrokeAmount.mouseOver(showStroke);
  sliderStrokeHue.mouseOver(showStroke);
  sliderStrokeSat.mouseOver(showStroke);
  sliderStrokeBri.mouseOver(showStroke);
  sliderStrokeAlpha.mouseOver(showStroke);
  checkStroke.mouseOver(showStroke);
  checkStrokeWeightAuto.mouseOver(showStroke);
  checkStrokeHue.mouseOver(showStroke);
  checkStrokeSat.mouseOver(showStroke);
  checkStrokeBri.mouseOver(showStroke);
  checkStrokeAlpha.mouseOver(showStroke);

  labels2[2].mouseOver(showFill);
  labels[22].mouseOver(showFill);
  labels[23].mouseOver(showFill);
  labels[24].mouseOver(showFill);
  labels[25].mouseOver(showFill);
  sliderFillHue.mouseOver(showFill);
  sliderFillSat.mouseOver(showFill);
  sliderFillBri.mouseOver(showFill);
  sliderFillAlpha.mouseOver(showFill);
  checkFill.mouseOver(showFill);
  checkFillHue.mouseOver(showFill);
  checkFillSat.mouseOver(showFill);
  checkFillBri.mouseOver(showFill);
  checkFillAlpha.mouseOver(showFill);
  
  labels[27].mouseOver(showPos);
  labels[28].mouseOver(showPos);
  sliderPositionX.mouseOver(showPos);
  sliderPositionY.mouseOver(showPos);
  checkPositionXAuto.mouseOver(showPos);
  checkPositionYAuto.mouseOver(showPos);

  labels[30].mouseOver(showImg);
  saveImage.mouseOver(showImg);

  paintMode.mouseOver(showPaint);

  labels[32].mouseOver(showVideo);
  buttonStartRecord.mouseOver(showVideo);
  buttonEndRecord.mouseOver(showVideo);


}

function showMenu(){
  xPos = 0 + padding;
  yPos = paddingTop;
  textAlign(LEFT);
  txt = "See how this project got developed.";
  txt2 = "Use Zense yourself. ";
  txt3 = "See some examples and what emotions they should display.";
  txt4 = "";
  txt5 = "";
}
function showTemp(){
  xPos = 0 + padding;
  yPos = paddingBottom;
  textAlign(LEFT);
  txt = "Start with a blanc canvas or choose a template.";
  txt2 = "";
  txt3 = "";
  txt4 = "";
  txt5 = "";
}
function showVolume(){
  xPos = width - padding;
  yPos = paddingTop;
  textAlign(RIGHT);
  txt = "Adjust the audio volume.";
  txt2 = "";
  txt3 = "";
  txt4 = "";
  txt5 = "";
}
function showShape(){
  xPos = width - padding;
  yPos = paddingTop;
  textAlign(RIGHT);
  txt = "Choose a shape and repeat it over the whole canvas.";
  txt2 = "";
  txt3 = "";
  txt4 = "";
  txt5 = "";
}
function showSize(){
  xPos = width - padding;
  yPos = mouseY;
  textAlign(RIGHT);
  txt = "Change the size or automate it.";
  txt2 = "";
  txt3 = "";
  txt4 = "";
  txt5 = "";
}
function showRot(){
  xPos = width - padding;
  yPos = mouseY;
  textAlign(RIGHT);
  txt = "Rotate the shape by 360 degrees or choose a automation speed.";
  txt2 = "";
  txt3 = "";
  txt4 = "";
  txt5 = "";
}
function showBg(){
  xPos = width - padding;
  yPos = mouseY;
  textAlign(RIGHT);
  txt = "Enable a background and change its color.";
  txt2 = "If disabled the background will be transparent.";
  txt3 = "";
  txt4 = "";
  txt5 = "";
}
function showStroke(){
  xPos = width - padding;
  yPos = mouseY;
  textAlign(RIGHT);
  txt = "Enable a stroke, change its line weight and its color.";
  txt2 = "";
  txt3 = "";
  txt4 = "";
  txt5 = "";
}
function showFill(){
  xPos = width - padding;
  yPos = mouseY;
  textAlign(RIGHT);
  txt = "Enable a fill and change its color.";
  txt2 = "";
  txt3 = "";
  txt4 = "";
  txt5 = "";
}
function showPos(){
  xPos = width - padding;
  yPos = paddingBottom;
  textAlign(RIGHT);
  txt = "Move the shape on the x and y-axis or automate it.";
  txt2 = "";
  txt3 = "";
  txt4 = "";
  txt5 = "";
}
function showPaint(){
  xPos = width - padding;
  yPos = paddingBottom;
  textAlign(RIGHT);
  txt = "If enabled the shape will get repeated every second. ";
  txt2 = "This allows you to create interesting patterns and animations.";
  txt3 = "Decreased alpha values will make smooth animations.";
  txt4 = "";
  txt5 = "";
}
function showImg(){
  xPos = width - padding;
  yPos = paddingBottom;
  textAlign(RIGHT);
  txt = "Download an image of your current canvas to your computer."; 
  txt2 = "The size relates to your canvas size which fills 95% of your window height. ";
  txt3 = "That means the larger your screen is the larger the image will be.";
  txt4 = "";
  txt5 = "";
}
function showVideo(){
  xPos = width - padding;
  yPos = paddingBottom;
  textAlign(RIGHT);
  txt = "Render a .webm video to your computer.";
  txt2 = "A .webm file can be opened in e.g. Chrome, Firfox, VLC Player";
  txt3 = "You can also convert it. Just search for a webm (to mp4) converter. ";
  txt4 = "Once you click the start button your animation will slow down.";
  txt5 = "The rendered video will be in 60 fps (frames per seconds).";
}

function draw(){

  background("#E7EDEF");

  if(frameCount < 60*2){
    yPos = width/2;
    xPos = height/2;
    textAlign(CENTER); // Only for first text

    txt = "Hover over any element on the screen to display informations."
    txt2 = "";
    txt3 = "";
    txt4 = "";
    txt5 = "";

  }

  push();
  translate(width/2,height/2);
  for(let i = 0; i<1000; i++){
 
    noFill()
    strokeWeight(2);
    scale(0.98,0.98)
    translate(mouseX,mouseY)

    stroke(200,100,0,0.2);
    
    rotate(10000)
    push()
    translate(width/20,height/20);
    ellipse(0,0, 50,50);
    pop()
  }
  pop();

  noStroke()
  fill("#353531");
  textSize(16);

  text(txt,xPos,yPos);
  text(txt2,xPos,yPos + lineHeight);
  text(txt3,xPos,yPos + lineHeight*2);
  text(txt4,xPos,yPos + lineHeight*3);
  text(txt5,xPos,yPos + lineHeight*4);

}