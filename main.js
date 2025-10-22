let gameName="Guess The Word Game";
document.title=gameName;
document.querySelector("h1").innerHTML=gameName;
document.querySelector("footer").innerHTML=`This ${gameName} Was Created By \u00A9A.Saied`;

let numberOfTries = 5;
let numberOfLetters = 5;
let currentTry = 1;
let numberOfHints = 2;

let wordToGuess = "";
let words = ["Drill", "Fibre", "Funny" , "Drink", "Field", "Giant" , "Drive", "Fifth", "Given" , "Drove", "Fifty", "Glass" , "Dying", "Fight", "Globe"];
wordToGuess=words[Math.floor(Math.random() * words.length)].toLowerCase();
let messageArea =document.querySelector(".message");

document.querySelector(".hint span").innerHTML=numberOfHints;
let hintBtn = document.querySelector(".hint");
hintBtn.addEventListener("click", getHint);


function getHint(){
    
    let allowedInputs = document.querySelectorAll("input:not([disabled])");
    let emptyAllowedInputs = Array.from(allowedInputs).filter((e)=>e.value === "");
    let randomInput = emptyAllowedInputs[Math.floor(Math.random() * emptyAllowedInputs.length)];
    let hintIndex = Array.from(allowedInputs).indexOf(randomInput);
    // console.log(allowedInputs);
    // console.log(emptyAllowedInputs);
    // console.log(randomInput);
    // console.log(hintIndex);
    
    if (numberOfHints > 0 && hintIndex !== -1) {
        numberOfHints--;
        document.querySelector(".hint span").innerHTML = numberOfHints;
    };
    if (numberOfHints === 0) {
        hintBtn.disabled = true;
    };

    if(hintIndex !== -1){
        if(hintIndex > 19){
            hintIndex -= 20;
            let hint = wordToGuess[hintIndex];
            randomInput.value=hint.toUpperCase();
        }else if(hintIndex > 14){
            hintIndex-=15;
            let hint = wordToGuess[hintIndex];
            randomInput.value=hint.toUpperCase();
        }else if (hintIndex > 9){
            hintIndex-=10;
            let hint = wordToGuess[hintIndex];
            randomInput.value=hint.toUpperCase();
        }else if (hintIndex > 4){
            hintIndex-=5;
            let hint = wordToGuess[hintIndex];
            randomInput.value=hint.toUpperCase();
        }else{
            let hint = wordToGuess[hintIndex];
            randomInput.value=hint.toUpperCase();}
    };
};

function generateInput(){
    const inputsContainer=document.querySelector(".inputs");
    //main trydiv
    for(i=0;i<numberOfTries;i++){
        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`try-${i+1}`);
        tryDiv.innerHTML=`<span>Try ${i+1}</span>`;
        if(i!==0){
            tryDiv.classList.add("disabled-inputs");
        };
        inputsContainer.appendChild(tryDiv);
        for(j=0;j<numberOfLetters;j++){
            const input = document.createElement("input");
            input.type="text";
            input.id=`guess${i+1}${j+1}`;
            input.setAttribute("maxlength","1");
            input.setAttribute("oninput","this.value=this.value.replace(/[0-9]/g,'');");
            tryDiv.appendChild(input);
        };
        inputsContainer.children[0].children[1].focus();
        const inputsInDisabledDiv=document.querySelectorAll(".disabled-inputs input");
        inputsInDisabledDiv.forEach((input) => {input.disabled=true});
        
        const inputs = document.querySelectorAll("input");
        inputs.forEach((input,index)=>{
            input.addEventListener("input",function(){
                this.value = this.value.toUpperCase();
                // console.log(index);
                const nextInput = inputs[index+1];
                if (nextInput){nextInput.focus()};
            });
        });
    }
};

const guessbtn=document.querySelector(".check");
guessbtn.addEventListener("click",checkWord);



function checkWord(){
    let allowedInputs = document.querySelectorAll("input:not([disabled])");
    let emptyAllowedInputs = Array.from(allowedInputs).filter((e)=>e.value === "");
    if(emptyAllowedInputs.length>0){
        return messageArea.innerHTML=`Please Fill The Required Areas First`;
    }else{
        messageArea.innerHTML="";
    let successGuess=true;
    for(z=0;z<numberOfLetters;z++){
        const inputField = document.querySelector(`#guess${currentTry}${z+1}`);
        const letter = inputField.value.toLowerCase();
        const actualLetter = wordToGuess[z];

        if(letter === actualLetter){
            inputField.classList.add("yes-in-place");
        }else if(wordToGuess.includes(letter) && letter!==""){
            inputField.classList.add("not-in-place");
            successGuess=false;
        }else if(letter!==""){
            inputField.classList.add("no");
            successGuess=false;
        }else if(letter===""){
            successGuess=false;
        }
    }
    if(successGuess){
        messageArea.innerHTML=`You Won The Word Is <span>${wordToGuess.toLocaleUpperCase()}</span>
        You Used ${2 - numberOfHints} Hints In ${currentTry} Tries`;
        // console.log(currentTry);
        let allTries = document.querySelectorAll(".inputs > div");
        // allTries.forEach((tryDiv)=>{tryDiv.classList.add("disabled-inputs")});
        allTries.forEach((tryDiv)=>{tryDiv.classList.add("no-display")});
        guessbtn.disabled=true;
        hintBtn.disabled=true;
    }else{
        // document.querySelector(`.try-${currentTry}`).classList.add("disabled-inputs");
        document.querySelector(`.try-${currentTry}`).classList.add("still-in-display");
        const currentTryInputs=document.querySelectorAll(`try-${currentTry} input`);
        currentTryInputs.forEach((input)=>{input.disabled=true});
        currentTry++
        let nextTryInput = document.querySelectorAll(`.try-${currentTry} input`);
        nextTryInput.forEach((input)=>{input.disabled=false});
        let nextTry=document.querySelector(`.try-${currentTry}`);
        if(nextTry){
            nextTry.classList.remove("disabled-inputs")
            nextTry.children[1].focus();
        }else {
            guessbtn.disabled=true;
            messageArea.innerHTML=`You Lost The Game As The Word Is <span>${wordToGuess}</span>`;
        }
    };
};
}

function handleBackspace(event) {
    if (event.key === "Backspace") {
        const inputs = document.querySelectorAll("input:not([disabled])");
        const currentIndex = Array.from(inputs).indexOf(document.activeElement);
        // console.log(currentIndex);
        const currentInput = inputs[currentIndex];
        const prevInput = inputs[currentIndex - 1];
    if (currentIndex > 0) {
        currentInput.value = "";
        prevInput.value = "";
        prevInput.focus();
    }
}
}
document.addEventListener("keydown", handleBackspace);


console.log(wordToGuess);

window.onload = function(){
    generateInput();
};






















