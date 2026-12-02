const basecolor= document.getElementById("colorpicker");
const colorbox1 = document.getElementById("colorbox1");
const colorbox2 = document.getElementById("colorbox2");
const colorbox3 = document.getElementById("colorbox3");
const colorbox4 = document.getElementById("colorbox4");
const colorbox5 = document.getElementById("colorbox5");
const hexval1 = document.getElementById("hexval1");
const hexval2 = document.getElementById("hexval2");
const hexval3 = document.getElementById("hexval3");
const hexval4 = document.getElementById("hexval4");
const hexval5 = document.getElementById("hexval5");
const  copy1 = document.getElementById("copy1");
const  copy2 = document.getElementById("copy2");
const  copy3 = document.getElementById("copy3");
const  copy4 = document.getElementById("copy4");
const  copy5 = document.getElementById("copy5");
const analogous= document.getElementById("analogous");
const complementary= document.getElementById("complementary");
const triadic = document.getElementById("triadic");
const monochromatic = document.getElementById("monochromatic");
const splitComplementary = document.getElementById("splitComplementary");
const infotitle = document.getElementById("info-title");
const infodesc = document.getElementById("info-description");
const infocard = document.getElementById("info-card");



//step1:get value from colorpicker. but it is inhexcode for analogous we nee to covert it into the
//HSL..so we bereack  hexcode string in r,g, b with slice()and convert it by parseInt()into decimal 
//then devide each by 255 to get hSl valuees
//H – Hue: Which color? (Red, green, blue, etc.)
// S – Saturation: How strong or dull is the color?
// L – Lightness: How light or dark is the color? 

//basecolor.addEventListener("input",colorchange)
analogous.addEventListener("click",colorchange);
function hslconv(){
    let  selectedcolor  = basecolor.value;
let r = parseInt(selectedcolor.slice(1,3),16);
let g = parseInt(selectedcolor.slice(3,5),16);
let b = parseInt(selectedcolor.slice(5,7),16);
let rnorm= r/255;
let gnorm=g/255;
let bnorm=b/255;
//rhsl, ghsl, and bhsl are normalized RGB values, not HSL values yet.
//to calculate
//Maximum value among rhsl, ghsl, bhsl.
// Minimum value among rhsl, ghsl, bhsl.

let max = Math.max(rnorm, gnorm, bnorm);
let min =Math.min(rnorm, gnorm, bnorm);
 let delta =max-min;
let lightness= (max+min)/2;
let saturation = delta === 0 ? 0 : delta /(1-Math.abs(2*lightness-1));

saturation = saturation*100;// value shoulb in % 
lightness= lightness*100;
let hue=0;

if(delta !== 0) {
    // Your existing hue if/else conditions here

//hue calcltion means which color high
if(max===rnorm)
{
hue = 60 * (((gnorm-bnorm)/delta)%6);
}
else if (max===gnorm)
{
hue = 60 * (((rnorm-bnorm)/delta)+2);
}
else
{
    hue = 60 * (((rnorm-gnorm)/delta)+4);
}
// -ve value can be it excepted handle it with bellow(-30+360) will alwas give +ve
if(hue<0){
    hue = hue+360;
}

}
return[hue,saturation,lightness]
}
function colorchange(){
showinfo(harmonyInfo[0].title, harmonyInfo[0].desc);
//array destructuring
let hsl =hslconv();
let hue = hsl[0];
let saturation = hsl[1];
let lightness = hsl[2];
//steps for getting hex values for hlc

//%360 will make hue in range 0 to 360 otherwise if hue 355 it will above 400 ist shold not
let color1 = (hue + 30) % 360;
let color2 = (hue + 15) % 360;
let color3 = (hue - 15 + 360) % 360;
let color4 = (hue - 30 + 360) % 360;

let result1 = `hsl(${hue},${saturation}%,${lightness}%)`;
let result2 = `hsl(${color1},${saturation}%,${lightness}%)`;
let result3 = `hsl(${color2},${saturation}%,${lightness}%)`;
let result4 = `hsl(${color3},${saturation}%,${lightness}%)`;
let result5 = `hsl(${color4},${saturation}%,${lightness}%)`;

//get colors to boxes dynymycally
colorbox1.style.backgroundColor = result1;
colorbox2.style.backgroundColor = result2;
colorbox3.style.backgroundColor = result3;
colorbox4.style.backgroundColor = result4;
colorbox5.style.backgroundColor = result5;
let hex1 = getHex (hue, saturation,lightness);
let hex2 = getHex (color1, saturation,lightness);
let hex3 = getHex (color2, saturation,lightness);
let hex4 = getHex (color3, saturation,lightness);
let hex5 = getHex (color4, saturation,lightness);
hexval1.textContent = hex1;
hexval2.textContent = hex2;
hexval3.textContent = hex3;
hexval4.textContent = hex4;
hexval5.textContent = hex5;
}



function getHex(hue, saturation, lightness) {

    if(saturation === 0) {
    let value = Math.round(lightness * 2.55);
    let hex = value.toString(16).padStart(2, "0");
    return "#" + hex + hex + hex;
}
    let R;
let G;
let B;
let saturation1 = saturation/100;//gives value 0 to 1 in points
let lightness1 = lightness/100;
let chroma = saturation1*(1-Math.abs(2*lightness1-1));
let x = chroma *(1-Math.abs(((hue/60)%2)-1));
let m=  lightness1- (chroma/2);//minimum rgb adjustent
if(hue>=0 && hue<60)
{
 R=chroma;
 G=x;
 B=0
}
else if(hue>=60 && hue<120)
{
  R=x;
 G=chroma;
 B=0   
}
else if(hue>=120 && hue<180)
{
  R=0;
 G=chroma ; 
 B=x 
}
else if(hue>=180 && hue<240)
{
  R=0;
 G=x;
 B=chroma     
}
else if(hue>=240 && hue<300)
{
 R=x;
 G=0;
 B=chroma  
}
else
{
 R=chroma;
 G=0;
 B=x   
}

 R = (R + m)*255;
 G = (G + m)*255;
 B = (B + m)*255;
 R = Math.round(R);
G = Math.round(G);
B = Math.round(B);//value not in points
//JavaScript has a useful method called padStart().
//It adds characters at the beginning of a string until it reaches the required length.
let rhex = R.toString(16).padStart(2,"0");//will convert it into hexadecimal base 16
let ghex = G.toString(16).padStart(2,"0");
let bhex = B.toString(16).padStart(2,"0");
let hexColor = "#" + rhex + ghex + bhex;
return hexColor;

}





//copyng the hexcode when clicked

let copybutton =[copy1,copy2, copy3, copy4,copy5];
let hexval = [ hexval1 , hexval2 , hexval3 , hexval4 , hexval5 ]

copybutton.forEach(function(button,index){
   button.addEventListener("click",function(){
    navigator.clipboard.writeText(hexval[index].textContent).then(function(){
        console.log("copied!!!");
       alert(button.title);
    })
   })
})

//COMPLEMENTARY 
complementary.addEventListener("click", opposite);
function opposite(){
showinfo(harmonyInfo[1].title, harmonyInfo[1].desc);
let hsl =hslconv();
let hue = hsl[0];
let saturation = hsl[1];
let lightness = hsl[2];

let oppositehue = (hue+180)%360;
let color1 = (oppositehue + 30) % 360;
let color2 = (oppositehue + 15) % 360;
let color3 = (oppositehue - 15 + 360) % 360;
let color4 = (oppositehue - 30 + 360) % 360;// bz value nont more than  total 360 deg;
let oppositehex = getHex(oppositehue, saturation, lightness);
let oppositehex1 = getHex(color2, saturation, lightness);
let oppositehex2 = getHex(color3, saturation, lightness);
let oppositehex3 = getHex(color1, saturation, lightness);
let oppositehex4 = getHex(color4, saturation, lightness);
hexval1.textContent= oppositehex;
hexval2.textContent= oppositehex1;
hexval3.textContent= oppositehex2;
hexval4.textContent= oppositehex3;
hexval5.textContent= oppositehex4;
colorbox1.style.backgroundColor= oppositehex;
colorbox2.style.backgroundColor= oppositehex1;
colorbox3.style.backgroundColor= oppositehex2;
colorbox4.style.backgroundColor= oppositehex3;
colorbox5.style.backgroundColor= oppositehex4

}
//TRIADIC : TAKING VALUES IN TRINGLE DIFFERENCE 120 deg each
triadic.addEventListener("click", triangle);
function triangle (){
    showinfo(harmonyInfo[2].title, harmonyInfo[2].desc);
let hsl =hslconv();
let hue = hsl[0];
let saturation = hsl[1];
let lightness = hsl[2];
let color1 = hue;
let color2 = (hue + 120) % 360;
let color3 = (hue + 240) % 360;
let color4 = (hue + 135) % 360;
let color5 = (hue + 255) % 360;
let triaodicColor1 = getHex(color3,saturation,lightness);
let triaodicColor2 = getHex(color5,saturation,lightness); 
let triaodicColor3 = getHex(color1,saturation,lightness); 
let triaodicColor4 = getHex(color2,saturation,lightness); 
let triaodicColor5 = getHex(color4,saturation,lightness);
colorbox1.style.backgroundColor= triaodicColor1;
colorbox2.style.backgroundColor= triaodicColor2;
colorbox3.style.backgroundColor= triaodicColor3;
colorbox4.style.backgroundColor= triaodicColor4;
colorbox5.style.backgroundColor= triaodicColor5;
}
//MONOCHROMATIC COLOR: ONLY LIGHTNESS WILL CHANGE

monochromatic.addEventListener("click",mono)
function mono(){
    showinfo(harmonyInfo[3].title, harmonyInfo[3].desc);
    //array destructuring
let hsl =hslconv();
let hue = hsl[0];
let saturation = hsl[1];
let lightness = hsl[2];
 

//One small safety step: make sure lightness stays between 0 and 100.
let color1 = lightness;

let color2 = Math.min(100, Math.max(0, lightness + 15));
let color3 = Math.min(100, Math.max(0, lightness + 30));
let color4 = Math.min(100, Math.max(0, lightness - 15));
let color5 = Math.min(100, Math.max(0, lightness - 30));

let monocolor1 =getHex(hue, saturation, color3);
let monocolor2 =getHex(hue, saturation, color2);
let monocolor3 =getHex(hue, saturation, color1);
let monocolor4 =getHex(hue, saturation, color4);
let monocolor5 =getHex(hue, saturation, color5);

colorbox1.style.backgroundColor= monocolor1;
colorbox2.style.backgroundColor= monocolor2;
colorbox3.style.backgroundColor= monocolor3;
colorbox4.style.backgroundColor= monocolor4;
colorbox5.style.backgroundColor= monocolor5;

}
//splitComplementary:Split complementary uses the two colors on either side of the opposite hue.
splitComplementary.addEventListener("click", split);

 function split(){
    showinfo(harmonyInfo[4].title, harmonyInfo[4].desc);
    let hsl =hslconv();
let hue = hsl[0];
let saturation = hsl[1];
let lightness = hsl[2];
let color1 = hue;
let color2 = (hue + 150) % 360;
let color3 = (hue + 210) % 360;
let color4 = (hue + 135) % 360;
let color5 = (hue + 225) % 360;

splitcol1= getHex(color1,saturation,lightness);
splitcol2= getHex(color2,saturation,lightness);
splitcol3= getHex(color3,saturation,lightness);
splitcol4= getHex(color4,saturation,lightness);
splitcol5= getHex(color5,saturation,lightness);

colorbox1.style.backgroundColor=splitcol3;
colorbox2.style.backgroundColor=splitcol2;
colorbox3.style.backgroundColor=splitcol1;
colorbox4.style.backgroundColor=splitcol4;
colorbox5.style.backgroundColor=splitcol5;

 }
//displying information related CREATE OBJECT
let harmonyInfo = [
    {
        title: "Analogous",
        desc: "Uses colors next to each other on the color wheel."
    },
    {
        title: "Complementary",
        desc: "Uses two colors opposite each other on the color wheel."
    },
    {
        title: "Triadic",
        desc: "Uses three colors equally spaced on the color wheel."
    },
    {
        title: "Monochromatic",
        desc: "Uses different lightness values of the same hue."
    },
    {
        title: "Split Complementary",
        desc: "Uses a base color and two colors beside its opposite."
    }
];

 function showinfo(title, desc){
    infotitle.textContent= title;
    infodesc.textContent= desc;
 }

 
