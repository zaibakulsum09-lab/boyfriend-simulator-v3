const startBtn = document.getElementById("startBtn");
const terminal = document.getElementById("terminal");
const output = document.getElementById("output");

const scanBtn = document.getElementById("scanBtn");
const diagnosticBtn = document.getElementById("diagnosticBtn");
const rewardBtn = document.getElementById("rewardBtn");

const spotify = document.getElementById("spotify");
const ending = document.getElementById("ending");
const title = document.getElementById("title");


let clicks = 0;


/* Typing animation */

function typeText(text){

    output.innerHTML = "";

    let i = 0;

    let typing = setInterval(()=>{

        output.innerHTML += text[i];

        i++;

        if(i >= text.length){
            clearInterval(typing);
        }

    },25);

}



/* Start simulation */

startBtn.addEventListener("click",()=>{

    startBtn.style.display="none";

    terminal.classList.remove("hidden");

    typeText(
`> BOOTING BOYFRIEND SIMULATOR v3.0...

> Loading relationship database...
> Checking loyalty modules...
> Installing love.exe...

SYSTEM READY.

Welcome to the ultimate boyfriend analysis terminal.`
    );

});



/* Boyfriend scan */

scanBtn.addEventListener("click",()=>{


let results=[

"Scanning... ❤️ Love levels detected: EXTREMELY HIGH",

"Warning ⚠️ Boyfriend may cause uncontrollable smiling",

"Analysis complete: 99.9% certified cutie detected",

"Searching database... Found: Professional annoying-but-lovable human",

"Relationship status: Too adorable to delete"

];


let random = results[Math.floor(Math.random()*results.length)];


typeText(
`> RUNNING BOYFRIEND SCAN...

${random}

> Scan complete.`
);


spotify.classList.remove("hidden");


});



/* Diagnostics */

diagnosticBtn.addEventListener("click",()=>{


let messages=[

"Diagnostic result: He is 87% likely to steal your fries",

"System error: Too much sweetness detected",

"Warning: Missing him levels are dangerously high",

"Repairing relationship... Adding extra hugs.exe",

"Battery status: Powered by his smile"

];


let random = messages[Math.floor(Math.random()*messages.length)];


typeText(
`> STARTING DIAGNOSTICS...

${random}

> Everything appears normal 💚`
);


});



/* Reward button */

rewardBtn.addEventListener("click",()=>{


typeText(
`> ACCESSING SECRET REWARD...

🎁 Reward unlocked!

You receive:
+ Unlimited smiles
+ Lifetime annoying privileges
+ Official title: His favourite person ❤️

Congratulations.`
);


setTimeout(()=>{

ending.classList.remove("hidden");

},2000);


});



/* Secret developer note
   Click title 5 times */

title.addEventListener("click",()=>{

    clicks++;


    if(clicks===5){

        alert(
`👨‍💻 Developer Note:

Made with lots of love.

Special user:
The person who gets to annoy him forever ❤️

System message:
Keep smiling.`
        );

        clicks=0;

    }

});