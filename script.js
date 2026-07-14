// =====================================
// VAMSI AI INVESTIGATION SYSTEM
// =====================================


const messages = [

"Connecting to Vamsi AI Database...",

"Scanning personality patterns...",

"Analyzing brother behavior...",

"Checking irritation levels...",

"Searching funny memories...",

"Calculating sibling compatibility...",

"Almost complete..."

];





let progress = 0;




function startInvestigation(){


document.querySelector(".hero")
.style.display="none";


let section =
document.getElementById("loadingSection");


section.classList.remove("hidden");



let text =
document.getElementById("loadingText");


let bar =
document.getElementById("progressBar");



let i=0;



let timer=setInterval(()=>{


text.innerHTML=messages[i];


progress+=15;


bar.style.width=
progress+"%";



i++;



if(i>=messages.length){


clearInterval(timer);



setTimeout(()=>{


section.classList.add("hidden");


document
.getElementById("scannerSection")
.classList.remove("hidden");



},1500);



}



},900);



}







// ================================
// SHOW REPORT
// ================================


function showAnalysis(){


hideAll();


document
.getElementById("analysisSection")
.classList.remove("hidden");


}




function showSecrets(){


hideAll();


document
.getElementById("secretSection")
.classList.remove("hidden");


}





function showRoast(){


hideAll();


document
.getElementById("roastSection")
.classList.remove("hidden");


newRoast();


}





function showMarriage(){


hideAll();


document
.getElementById("marriageSection")
.classList.remove("hidden");


calculateMarriage();


}





function showFinal(){


hideAll();


document
.getElementById("finalSection")
.classList.remove("hidden");


confettiBlast();


}





function hideAll(){


let sections=document.querySelectorAll("section");


sections.forEach(s=>{


if(!s.classList.contains("hero")){


s.classList.add("hidden");


}


});


}






// ================================
// SECRET FILES
// ================================



function openFile(number){


let result =
document.getElementById("fileResult");



let files=[


`
📁 Why Vamsi Is Annoying

Searching...

Searching...

Result Found:

Too much confidence detected 😂
`,


`
📁 Hidden Talents

Scanning...

Found:

Making everyone laugh.

Being a good brother ❤️
`,


`
📁 Sister Complaints

Database Loading...

Warning:

Too many complaints.

But love level is higher ❤️
`


];



result.innerHTML=
files[number-1];


}








// ================================
// ROAST GENERATOR
// ================================



let roasts=[


"Vamsi detected. Confidence level: Unlimited 😂",


"AI Warning: Vamsi may win arguments using pure confidence.",


"Breaking News: Vamsi has been caught being correct sometimes.",


"System Error: Too much brother attitude detected.",


"AI Result: 99% human, 1% professional teaser 😈",


"Warning: Vamsi's smile can escape any punishment."


];





function newRoast(){


let random=
Math.floor(Math.random()*roasts.length);



document
.getElementById("roastText")
.innerHTML=
roasts[random];


}









// ================================
// MARRIAGE SYSTEM
// ================================



function calculateMarriage(){


let percent =
document.getElementById("percentage");


let result =
document.getElementById("marriageResult");



let count=0;



let timer=setInterval(()=>{


count+=5;


percent.innerHTML=
count+"%";



if(count>=100){


clearInterval(timer);



setTimeout(()=>{


percent.innerHTML=
"0.000001%";



result.innerHTML=

`

AI Investigation Complete 🤖

Searching worldwide...

Countries checked: 195 🌎

Universe checked: 12 galaxies 🌌


Result:

Partner database confused.

Reason:

Too busy being Vamsi 😂


`;



},500);



}



},100);




}









// ================================
// THEME SWITCH
// ================================



let dark=true;



document
.getElementById("themeBtn")
.onclick=function(){


if(dark){


document.body.style.background=

"linear-gradient(135deg,#ddd6fe,#fce7f3)";


document.body.style.color="#111";


this.innerHTML="☀️";


dark=false;



}

else{


location.reload();


}



};









// ================================
// CONFETTI
// ================================



function confettiBlast(){



for(let i=0;i<120;i++){



let c=document.createElement("div");


c.style.position="fixed";

c.style.width="12px";

c.style.height="12px";


c.style.left=
Math.random()*100+"vw";


c.style.top="-20px";


c.style.borderRadius="50%";


c.style.background=
`hsl(${Math.random()*360},100%,50%)`;


c.style.zIndex="9999";



document.body.appendChild(c);



let animation=
c.animate([


{

transform:"translateY(0) rotate(0)"

},


{

transform:
`
translateY(100vh)
rotate(720deg)
`

}


],{


duration:
2000+
Math.random()*2000


});



animation.onfinish=()=>{

c.remove();

};



}



}









// ================================
// SECRET CLICK
// ================================



let clicks=0;



document
.querySelector(".logo")
.onclick=function(){


clicks++;


if(clicks===5){


alert(

"🤖 SECRET MESSAGE\n\nVamsi has been officially detected as:\n\nThe Best Brother With Maximum Annoying Power 😂❤️"

);


clicks=0;


}



};