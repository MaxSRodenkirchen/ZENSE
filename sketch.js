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

let sliderVolume;
let song1;

let canvasXY= 700;
let halfCanvas;
let sliderFirstCol = canvasXY +150
let sliderSecondCol = sliderFirstCol +190
let sliderFirstRow = 50;
let paintMode;
let saveImage;
let valueList = [];


let buttonStartRecord;
let startRecord = false;
let loopRecord = false;
let buttonEndRecord;
let endRecord = false;
let recordText;
let recordFrameCount = 0;
let recordTotalFrames = 60 * 1;

let recordInfo = []
recordInfo.push("   " );
recordInfo.push("   " );
recordInfo.push("To get the render video function work correctly please use Firefox, Edge or Chrome!" );
recordInfo.push("If the video is to blurred you probably have a transparent background." );
recordInfo.push("Enable the background, disable and reactivate the paint mode. This way the background will get drawn." );
recordInfo.push("   " );
recordInfo.push("   " );

recordInfo.push("It takes a while to render the video. The animation slows down while rendering.   " );
recordInfo.push("The rendered video will be in 60 frames per second." );
recordInfo.push("To open a .webm file use Firefox, Chrome or the VLC Player." );
recordInfo.push("You can also look for a webm (to mp4) converter online. " );
recordInfo.push("   " );
recordInfo.push("   " );

recordInfo.push("The function behind the video record is under copyright.  " );
recordInfo.push("MIT licensed, Copyright (C) 2012-2016 Jaume Sanchez Elias, http://www.clicktorelease.com   " );




let canvasForPosition;
let canvasPadding;
let txt, txt2, txt3, txt4;
let totalLines = 34;

let test = 0;
 


function setup() {

  //================================================= GENERAL SETTINGS
  canvasXY = windowHeight/100*94;
  halfCanvas = -canvasXY/2;
  canvasPadding = (windowHeight-canvasXY)/2;
  canvasForPosition = createCanvas(canvasXY, canvasXY);
  canvasForPosition.parent('#canvas');
  //noCanvas();
  colorMode(HSB);
  angleMode(DEGREES);
  rectMode(CENTER);

  textFont('Trebuchet MS');
  
  print("Window Width = "+ windowWidth + "; canvasXY = "+canvasXY+"; Canvas Width = " + width );
  print("Window Height = "+ windowHeight + "; Canvas Height = " + height + "; Half Canvas = " + halfCanvas);
  print("********************* Press P to save Values *********************")



  //================================================= SLIDERS === ** paste template values from here
  sliderVolume = createSlider(0,1,1,0.0001);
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
  sliderSize = createSlider(10, height-3.5,height,0.00001);
  sliderRotate = createSlider(0, 360,0,0.01);
  sliderRotateAuto = createSlider(0,25,0,0.01);
  sliderBgHue = createSlider(0,360,189)
  sliderBgSat = createSlider(0,100,21)
  sliderBgBri = createSlider(0,100,79)
  sliderStrokeAmount = createSlider(0,0.5,0.005,0.0001)
  sliderStrokeHue = createSlider(0,360,200);
  sliderStrokeSat = createSlider(0,100,50);
  sliderStrokeBri = createSlider(0,100,15);
  sliderStrokeAlpha = createSlider(0,1,1,0.0001);
  sliderFillHue = createSlider(0,360,196);
  sliderFillSat = createSlider(0,100,47);
  sliderFillBri = createSlider(0,100,64);
  sliderFillAlpha = createSlider(0,1,1,0.0001);
  sliderPositionX = createSlider(0, 1, 0.5,  0.05)
  sliderPositionY = createSlider(0, 1, 0.5, 0.05)

  //=================================================CHECKBOXES

  checkShapeRepeat = createCheckbox(' Repeat', false);
  checkScaleAuto = createCheckbox(' Automate', false);
  checkBG = createCheckbox (' Enable',false);
  checkBgHue = createCheckbox(' Automate', false)
  checkBgSat = createCheckbox(' Automate', false)
  checkBgBri = createCheckbox(' Automate', false)
  checkStroke = createCheckbox(' Enable', true);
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
 
  //=================================================BUTTONS  === ** to here

  saveImage = createButton('Save Image');
  saveImage.mousePressed(downloadImage);
  buttonStartRecord = createButton('Start Videorecord');
  buttonStartRecord.mousePressed(startRecordF);
  buttonEndRecord = createButton('End Videorecord');
  buttonEndRecord.mousePressed(endRecordF);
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

  //=================================================POSITION BUTTONS

  paintMode.parent('#c30');
  saveImage.parent('#30');
  buttonStartRecord.parent('#32');
  buttonEndRecord.parent('#c32');

  //=================================================CALCULATION

  totalShapes= int(map(canvasXY,724,1110,52,80));
  loopArrayF(); //Fills my Loop Values
  
  
  if(checkBG.checked()===true){
    background(sliderBgHue.value(),sliderBgSat.value(),sliderBgBri.value());
  }else{
    clear();
  }

  song1 = loadSound("music/bg-music.wav", loaded)
   
}
function loaded(){
  
  song1.loop();
}

let i = 0;

function draw(){
  
  translate(width/2, height/2);

  song1.setVolume(sliderVolume.value()); // Volume Slider


  //================================================= PRINT VALUES
  let value = 2;

  valueList[value-2] = ""
  valueList[value-1] = "Zense by Max Severin Rodenkirchen "
  valueList[value+0] = "These are the values of the Zense Interface "
  valueList[value+1] = "These codelines are only useful combined with the original js code. "
  valueList[value+2] = "It was saved at: hour " + hour() + ", minute " + minute() + ", second " + second() 
  valueList[value+3] = "   "
  valueList[value+4] = "  //=================================================POSITION SLIDERS"
  valueList[value+5] = "   "
  valueList[value+6] = "  sliderVolume = createSlider(0,1," + sliderVolume.value() + ",0.0001);"
  valueList[value+7] = "  selectShape=createSelect('Change Shape');"
  valueList[value+8] = "    selectShape.option('Circle');"
  valueList[value+9] = "    selectShape.option('Oval');"
  valueList[value+10] = "   selectShape.option('Semicircle');"
  valueList[value+11] = "   selectShape.option('Line');"
  valueList[value+12] = "   selectShape.option('Square');"
  valueList[value+13] = "   selectShape.option('Rhombus');"
  valueList[value+14] = "   selectShape.option('Rectangle');"
  valueList[value+15] = "   selectShape.option('Trapezoid');"
  valueList[value+16] = "   selectShape.option('Parallelogram');"
  valueList[value+17] = "   selectShape.option('Cross');"
  valueList[value+18] = "   selectShape.option('Triangle');"
  valueList[value+19] = "   selectShape.option('Star');"
  valueList[value+20] = "   selectShape.option('Pentagon');"
  valueList[value+21] = "   selectShape.option('Hexagon');"
  valueList[value+22] = "   selectShape.option('Octagon');"
  valueList[value+23] = "  selectShape.selected('" + selectShape.value() + "');"
  valueList[value+24] = "  // selectShape.style('background-color', 'orange') "
  valueList[value+25] = "  sliderSize = createSlider(10, height-3.5,"+ sliderSize.value()+",0.00001);"
  valueList[value+26] = "  sliderRotate = createSlider(0, 360,"+sliderRotate.value()+",0.01);"
  valueList[value+27] = "  sliderRotateAuto = createSlider(0,25,"+sliderRotateAuto.value()+",0.01);"
  valueList[value+28] = "  sliderBgHue = createSlider(0,360,"+sliderBgHue.value()+")"
  valueList[value+29] = "  sliderBgSat = createSlider(0,100,"+sliderBgSat.value()+")"
  valueList[value+30] = "  sliderBgBri = createSlider(0,100,"+sliderBgBri.value()+")"
  valueList[value+31] = "  sliderStrokeAmount = createSlider(0,0.5,"+sliderStrokeAmount.value()+",0.0001)"
  valueList[value+32] = "  sliderStrokeHue = createSlider(0,360,"+sliderStrokeHue.value()+");"
  valueList[value+33] = "  sliderStrokeSat = createSlider(0,100,"+sliderStrokeSat.value()+");"
  valueList[value+34] = "  sliderStrokeBri = createSlider(0,100,"+sliderStrokeBri.value()+");"
  valueList[value+35] = "  sliderStrokeAlpha = createSlider(0,1,"+sliderStrokeAlpha.value()+",0.0001);"
  valueList[value+36] = "  sliderFillHue = createSlider(0,360,"+sliderFillHue.value()+");"
  valueList[value+37] = "  sliderFillSat = createSlider(0,100,"+sliderFillSat.value()+");"
  valueList[value+38] = "  sliderFillBri = createSlider(0,100,"+sliderFillBri.value()+");"
  valueList[value+39] = "  sliderFillAlpha = createSlider(0,1,"+sliderFillAlpha.value()+",0.0001);"
  valueList[value+40] = "  sliderPositionX = createSlider(0, 1, "+sliderPositionX.value()+",  0.05)"
  valueList[value+41] = "  sliderPositionY = createSlider(0, 1, "+sliderPositionY.value()+", 0.05)"
  valueList[value+42] = "   "
  valueList[value+43] = "  //=================================================POSITION CHECKBOXES"
  valueList[value+44] = "   "
  valueList[value+45] = "  checkShapeRepeat = createCheckbox(' Repeat', "+checkShapeRepeat.checked()+");"
  valueList[value+46] = "  checkScaleAuto = createCheckbox(' Automate',  "+checkScaleAuto.checked()+");"
  valueList[value+47] = "  checkBG = createCheckbox (' Enable', "+checkBG.checked()+");"
  valueList[value+48] = "  checkBgHue = createCheckbox(' Automate',  "+checkBgHue.checked()+")"
  valueList[value+49] = "  checkBgSat = createCheckbox(' Automate',  "+checkBgSat.checked()+")"
  valueList[value+50] = "  checkBgBri = createCheckbox(' Automate',  "+checkBgBri.checked()+")"
  valueList[value+51] = "  checkStroke = createCheckbox(' Enable',  "+checkStroke.checked()+");"
  valueList[value+52] = "  checkStrokeWeightAuto = createCheckbox(' Automate',  "+checkStrokeWeightAuto.checked()+")"
  valueList[value+53] = "  checkStrokeHue = createCheckbox(' Automate',  "+checkStrokeHue.checked()+");"
  valueList[value+54] = "  checkStrokeSat = createCheckbox(' Automate',  "+checkStrokeSat.checked()+");"
  valueList[value+55] = "  checkStrokeBri = createCheckbox(' Automate',  "+checkStrokeBri.checked()+");"
  valueList[value+56] = "  checkStrokeAlpha = createCheckbox(' Automate',  "+checkStrokeAlpha.checked()+");"
  valueList[value+57] = "  checkFill = createCheckbox(' Enable',  "+checkFill.checked()+")"
  valueList[value+58] = "  checkFillHue = createCheckbox(' Automate',  "+checkFillHue.checked()+");"
  valueList[value+59] = "  checkFillSat = createCheckbox(' Automate',  "+checkFillSat.checked()+");"
  valueList[value+60] = "  checkFillBri = createCheckbox(' Automate',  "+checkFillBri.checked()+");"
  valueList[value+61] = "  checkFillAlpha = createCheckbox(' Automate', "+checkFillAlpha.checked()+");"
  valueList[value+62] = "  checkPositionXAuto = createCheckbox(' Automate',  "+checkPositionXAuto.checked()+")"
  valueList[value+63] = "  checkPositionYAuto = createCheckbox(' Automate',  "+checkPositionYAuto.checked()+");"
  valueList[value+64] = "  paintMode = createCheckbox(' PAINT MODE',  "+paintMode.checked()+");"
        
   
  //**************************************** */ START RECORD
    if(startRecord === true){
      if(checkBG.checked()=== false ){
      
      }
      capturer.start();
      loopRecord = true;
      startRecord = false;
      recordFrameCount = 0;
    }

  //**************************************** */ POSITION
  if(checkPositionXAuto.checked()===true){
    positionX = lerp(-canvasXY,canvasXY,loopArray[positionXCount]);
    positionXCount++;
    if(positionXCount >= loopArray.length){
      positionXCount = 0;
    }
  }else{
    positionX = lerp(-canvasXY,canvasXY,sliderPositionX.value());
  }
  if(checkPositionYAuto.checked()===true){
    positionY = lerp(-canvasXY,canvasXY,loopArray[positionYCount]);
    positionYCount++;
    if(positionYCount >= loopArray.length){
      positionYCount = 0;
    }
  }else{
    positionY = lerp(-canvasXY,canvasXY,sliderPositionY.value());
  }
  translate(positionX,positionY)

  //**************************************** */ STROKE WEIGHT
  if(checkStrokeWeightAuto.checked()===true){
    strokeWeightAmount = lerp(0,0.5,loopArray[strokeWeigthCount]);
    strokeWeigthCount++;
    if(strokeWeigthCount >= loopArray.length){
      strokeWeigthCount = 0;
    }
  }else{
    strokeWeightAmount = sliderStrokeAmount.value();
  }
  strokeWeight(strokeWeightAmount);

  //**************************************** */ BG COLOR
  if(paintMode.checked()==false){
    //HUE
    if(checkBgHue.checked()==true){
      bgHue = loopArray[bgHueCount]*360;
      bgHueCount++;
      if(bgHueCount >= loopArray.length){
        bgHueCount = 0;
      }
    }else{
      bgHue = sliderBgHue.value();
    }
    //SATURATION
    if(checkBgSat.checked()==true){
      bgSat = loopArray[bgSatCount]*100;
      bgSatCount++;
      if(bgSatCount >= loopArray.length){
        bgSatCount = 0;
      }
    }else{
      bgSat = sliderBgSat.value();
    }
    //BRIGHTNESS
     if(checkBgBri.checked()==true){
      bgBri = loopArray[bgBriCount]*100;
      bgBriCount++;
      if(bgBriCount >= loopArray.length){
        bgBriCount = 0;
      }
    }else{
      bgBri = sliderBgBri.value();
    }
    if(checkBG.checked()===true){
      background(bgHue,bgSat,bgBri);
    }else{
      clear();
    }
  }

  //**************************************** */ STROKE COLOR
  //HUE


  if(checkStrokeHue.checked()==true){
    strokeHue = loopArray[strokeHueCount]*360;
    strokeHueCount++;
    if(strokeHueCount >= loopArray.length){
    strokeHueCount = 0;
    }
  }else{
    strokeHue = sliderStrokeHue.value();
  }
  //Saturation
  if(checkStrokeSat.checked()==true){
    strokeSat = loopArray[strokeSatCount]*100;
    strokeSatCount++;
    if(strokeSatCount >= loopArray.length){
      strokeSatCount = 0;
    }
  }else{
    strokeSat = sliderStrokeSat.value();
  }
  //Brightness
  if(checkStrokeBri.checked()==true){
    strokeBri = loopArray[strokeBriCount]*100;
    strokeBriCount++;
    if(strokeBriCount >= loopArray.length){
      strokeBriCount = 0;
    }
  }else{
    strokeBri = sliderStrokeBri.value();
  }
  //ALPHA
  if(checkStrokeAlpha.checked()==true){
    strokeAlpha = loopArray[strokeAlphaCount];
    strokeAlphaCount++;
    if(strokeAlphaCount >= loopArray.length){
      strokeAlphaCount = 0;
    }
  }else{
    strokeAlpha = sliderStrokeAlpha.value();
  }
  if(checkStroke.checked()===false){
    noStroke();
  }else{
    stroke(strokeHue,strokeSat,strokeBri,strokeAlpha);
  }

  //**************************************** */ FILL COLOR
  //HUE
  if(checkFillHue.checked()==true){
    fillHue = loopArray[fillHueCount]*360;
    fillHueCount++;
    if(fillHueCount >= loopArray.length){
    fillHueCount = 0;
    }
  }else{
    fillHue = sliderFillHue.value();
  }
  //Saturation
  if(checkFillSat.checked()==true){
    fillSat = loopArray[fillSatCount]*100;
    fillSatCount++;
    if(fillSatCount >= loopArray.length){
      fillSatCount = 0;
    }
  }else{
    fillSat = sliderFillSat.value();
  }
  //Brightness
  if(checkFillBri.checked()==true){
    fillBri = loopArray[fillBriCount]*100;
    fillBriCount++;
    if(fillBriCount >= loopArray.length){
      fillBriCount = 0;
    }
  }else{
    fillBri = sliderFillBri.value();
  }
  //ALPHA
  if(checkFillAlpha.checked()==true){
    fillAlpha = loopArray[fillAlphaCount];
    fillAlphaCount++;
    if(fillAlphaCount >= loopArray.length){
      fillAlphaCount = 0;
    }
  }else{
    fillAlpha = sliderFillAlpha.value();
  }
  if(checkFill.checked()===false){
    noFill();
  }else{
    fill(fillHue,fillSat,fillBri,fillAlpha);
  }

  //**************************************** */ COLOR MOUSE CLICK
/*
  let textColor = color('#568EA3');
  let white = color('#353531');

  if(checkShapeRepeat.checked() === true){
    checkShapeRepeat.style("color", textColor);
  }else{
    checkShapeRepeat.style("color", white);
  }  
  if(checkScaleAuto.checked() === true){
    checkScaleAuto.style("color", textColor);
  }else{
    checkScaleAuto.style("color", white);
  }  
  if(checkBG.checked() === true){
    checkBG.style("color", textColor);
  }else{
    checkBG.style("color", white);
  }  
  if(checkBgHue.checked() === true){
    checkBgHue.style("color", textColor);
  }else{
    checkBgHue.style("color", white);
  }  
  if(checkBgSat.checked() === true){
    checkBgSat.style("color", textColor);
  }else{
    checkBgSat.style("color", white);
  }  
  if(checkBgBri.checked() === true){
    checkBgBri.style("color", textColor);
  }else{
    checkBgBri.style("color", white);
  }  
  if(checkStroke.checked() === true){
    checkStroke.style("color", textColor);
  }else{
    checkStroke.style("color", white);
  }  
  if(checkStrokeWeightAuto.checked() === true){
    checkStrokeWeightAuto.style("color", textColor);
  }else{
    checkStrokeWeightAuto.style("color", white);
  }  
  if(checkStrokeHue.checked() === true){
    checkStrokeHue.style("color", textColor);
  }else{
    checkStrokeHue.style("color", white);
  }  
  if(checkStrokeSat.checked() === true){
    checkStrokeSat.style("color", textColor);
  }else{
    checkStrokeSat.style("color", white);
  }  
  if(checkStrokeBri.checked() === true){
    checkStrokeBri.style("color", textColor);
  }else{
    checkStrokeBri.style("color", white);
  }  
  if(checkStrokeAlpha.checked() === true){
    checkStrokeAlpha.style("color", textColor);
  }else{
    checkStrokeAlpha.style("color", white);
  }  
  if(checkFill.checked() === true){
    checkFill.style("color", textColor);
  }else{
    checkFill.style("color", white);
  }  
  if(checkFillHue.checked() === true){
    checkFillHue.style("color", textColor);
  }else{
    checkFillHue.style("color", white);
  }  
  if(checkFillSat.checked() === true){
    checkFillSat.style("color", textColor);
  }else{
    checkFillSat.style("color", white);
  }  
  if(checkFillBri.checked() === true){
    checkFillBri.style("color", textColor);
  }else{
    checkFillBri.style("color", white);
  }   
  if(checkFillAlpha.checked() === true){
    checkFillAlpha.style("color", textColor);
  }else{
    checkFillAlpha.style("color", white);
  }
  if(checkPositionXAuto.checked() === true){
    checkPositionXAuto.style("color", textColor);
  }else{
    checkPositionXAuto.style("color", white);
  }  
  if(checkPositionYAuto.checked() === true){
    checkPositionYAuto.style("color", textColor);
  }else{
    checkPositionYAuto.style("color", white);
  }  
  if(paintMode.checked() === true){
    paintMode.style("color", textColor);
  }else{
    paintMode.style("color", white);
  }
  */
  //**************************************** */ SCALE
  if(checkScaleAuto.checked()==true){
    size = lerp(10, height-3.5,loopArray[scaleAutoCount] )
    scaleAutoCount++;
  
    
    if(scaleAutoCount >= loopArray.length){
      scaleAutoCount = 0;
    }
    
  }else{
    size = sliderSize.value();
  }

  scale(size,size);

  //**************************************** */ ROTATE
  if (sliderRotateAuto.value() > 0){
    rotateAutoAmount = rotateAutoAmount + sliderRotateAuto.value();
  }
  rotate(rotateAutoAmount);
  rotate(sliderRotate.value());

  //**************************************** */ START INFO TEXT

  push()
  textSize(2);
  textAlign(CENTER)
  fill("#353531")
  scale(0.01,0.01)
  text(txt, 0, -3);
  text(txt2, 0, 0);
  text(txt3, 0, 3);
  pop()
//
  if(frameCount<60*4){
    txt = "For best compatibility please use Firefox, Edge or Chrome!"
    txt2 = "Otherwise the video render function might not work."
    txt3 = 'Your canvas is '+ canvasXY + " x " + canvasXY + " px.";
  }
  if(frameCount < 60*2){
  }
  if(frameCount>60*4){
    txt = "";
    txt2 = "";
    txt3 = "";
  }



  //**************************************** */ SHAPE

  if(checkShapeRepeat.checked()==false){
  shape(0,0);
  }
  if(checkShapeRepeat.checked()==true){
    for(let moveX= -totalShapes; moveX <= totalShapes; moveX++){
      for(let moveY = -totalShapes; moveY <= totalShapes; moveY++){
        push();
        translate(moveX,moveY);
        shape();
        pop();
      }
    }
  }
  
  //**************************************** */ RECORD END

  if(loopRecord === true){
    capturer.capture(canvas);
    recordText.html("Frame " + recordFrameCount);
    recordFrameCount++;

  }
  if(endRecord === true){ 
    capturer.save()
    capturer.stop()
    saveStrings(recordInfo, "READ-ME" + ".txt");
    loopRecord = false;
    endRecord = false;
    recordText.html("Render");
  }

}


function shape (){
  

  
  //**************************************** */ SHAPE

  if(selectShape.value()=='Circle'){    
    ellipse(0,0, 1,1);
    
  }
  if(selectShape.value()=='Oval'){
    ellipse(0,0,0.5,1);
  }
  if(selectShape.value()=='Semicircle'){
    arc(0,0,1,1,90,90*3)
  }
  if(selectShape.value()=='Line'){  
    line(-0.5,-0.5, 0.5,0.5);
  }
  if(selectShape.value()=='Square'){
    rect(0,0, 1,1);
  }
  if(selectShape.value()=='Rhombus'){  
    //Rhombus
    beginShape();
    vertex(0,-0.5);
    vertex(0.35,0);
    vertex(0,0.5)
    vertex(-0.35,0);
    endShape(CLOSE);
  }
  if(selectShape.value()=='Rectangle'){
    rect(0,0, 1,0.5);
  }
  if(selectShape.value()=='Trapezoid'){  
    //TRAPEZ
    quad(-0.25,-0.35,  0.25,-0.35,  0.5,0.35, -0.5,0.35);
  } 
  if(selectShape.value()=='Parallelogram'){  
    //Parallelogramm
    beginShape();
    vertex(-0.17,-0.33);
    vertex(0.5,-0.33);
    vertex(0.17,0.33)
    vertex(-0.5,0.33);
    endShape(CLOSE);
  }  
  if(selectShape.value()=='Cross'){  
    //Kreuz
    beginShape();
    vertex(-0.25,-0.5);
    vertex(0.25,-0.5);
    vertex(0.25,-0.25)
    vertex(0.5,-0.25);
    vertex(0.5,0.25);
    vertex(0.25,0.25);
    vertex(0.25,0.5);
    vertex(-0.25,0.5);
    vertex(-0.25,0.25);
    vertex(-0.5,0.25);
    vertex(-0.5,-0.25);
    vertex(-0.25,-0.25);
    endShape(CLOSE);
  }
  if(selectShape.value()=='Triangle'){  
    var hoehe = sqrt(0.75);
    var y1 = lerp(0.5,-0.5,hoehe);
    var r = 0.5 - (1 / (2 * sqrt(3)));
    triangle(0, y1-r, 0.5, 0.5-r, -0.5, 0.5-r);
  }
  
  if(selectShape.value()=='Star'){  
    //STAR
    beginShape();
    vertex(0,-0.5);
    vertex(0.11,-0.15);
    vertex(0.48,-0.15)
    vertex(0.18,0.06);
    vertex(0.29,0.41);
    vertex(0,0.19);
    vertex(-0.29,0.41);
    vertex(-0.18,0.06);
    vertex(-0.48,-0.15);
    vertex(-0.11,-0.15);
    endShape(CLOSE);
  }
  if(selectShape.value()=='Pentagon'){  
    //Pentagon
    beginShape();
    vertex(0,-0.48);
    vertex(0.47,-0.15);
    vertex(0.29,0.4)
    vertex(-0.29,0.4);
    vertex(-0.47,-0.15);
    endShape(CLOSE);
  }
  if(selectShape.value()=='Hexagon'){  
    //Hexagon
    beginShape();
    vertex(-0.25,-0.43);
    vertex(0.25,-0.43);
    vertex(0.5,0)
    vertex(0.25,0.43);
    vertex(-0.25,0.43);
    vertex(-0.5,0);
    endShape(CLOSE);
  }
  if(selectShape.value()=='Octagon'){  
    //Octagon
    beginShape();
    vertex(-0.21,-0.5);
    vertex(0.21,-0.5);
    vertex(0.5,-0.21)
    vertex(0.5,0.21);
    vertex(0.21,0.5);
    vertex(-0.21,0.5);
    vertex(-0.5,0.21);
    vertex(-0.5,-0.21);
    endShape(CLOSE);
  }

}


function downloadImage(){
  save(hour() + "-" + minute() + "-" + second() + ".png");
}

function loopArrayF(){
  let i = 0;
  let j = 0;

  while( j < loopArrayAmount){ 
    loopArray[i] = j/loopArrayAmount;
    i++;
    j++;
  } while ( j > 0){
    loopArray[i] = j/loopArrayAmount;
    i++;
    j--;
  }
}

function startRecordF(){
  startRecord = true;
}
function endRecordF(){
  endRecord = true;
}

function keyPressed() {
  if (keyCode === 80) {
    saveStrings(valueList, hour() + "-" + minute() + "-" + second() + ".txt");
    save(hour() + "-" + minute() + "-" + second() + ".png");

  } 
}