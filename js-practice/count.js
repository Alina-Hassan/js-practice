// document ma kaam karwanayna ka liya hum DOM(document OBJECT MODEL) used kartay hai DOM aik tree hai means html or headma
 // browser ma kaam karwanayna ka liya hum BOM(BROWSER OBJECT MODEL) used kartay hai means uper hota hai  ma
// function is a reuseble  block of code design to perform a specific tak means kisi khash kaam  koh karna kah liya ya jab chalta hai jab user kahay mean
//  There are 2 type of model in js 
// 1) DOM
// 2) BOM
//  there are 8 type of DOM method
// 1) document . getElementByID();
// 2) document . getElementByClassName( );
// 3) document . getElementByTagName();
// 4) document . querySelector();
// 5) document . querySelectorAll();
// 6) document . getElementByName();
// 7) document . closest();
// 8) document . closest();

// math.random kah bydeafult value 0-1 or yah javascript ma random serires grnerate karta hai
// textContent under joh value hai ius koh target kartahai
let count=0;

function increment(){
    count++;
    document.getElementById('count').textContent =count;
}       
function decremrent(){
    count--;
    document.getElementById('count').textContent =count;
}    
function reset(){
    count=0;
    document.getElementById('count').textContent =count;
}        
 
// let range=Math.floor(Math.random()*10)+1
// console.log(range);
// *10 means hum na 0 sa 10 ka darmiyan float number aye gah magar 10 nahi aye gah * means range ki value increase karta hai
// agar 0 ma number nahi chiyah ius ma hum +1 karay gah
// Mth.floor reciporcal karta hai

// console.log(Math.ceil(34.890).toFixed(4))
// tofixed point kah baad kitni value aye gah ius kah liya used hota hai agar value na hu tofixe khud hr 000 zero provide karta hai

// let score= +prompt("Enter your score");
// let star = Math.floor(score);
// document.write("⭐".repeat(star));

// let rate= +prompt("Enter your numb ?")
// let emoji=Math.ceil(rate)

// document.write("😍".repeat(emoji))