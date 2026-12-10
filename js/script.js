function showInstr(){
    let ar = document.getElementById("arrow");
    ar.classList.toggle("bi-arrow-right-circle");
    ar.classList.toggle("bi-arrow-down-circle-fill");
    document.getElementById("instr").classList.toggle("d-none");
}

let insertedNumbers = [];
let randomNumber = Math.floor(Math.random() * 101);

function start(){
    console.log("Il numero è " + randomNumber);
    document.getElementById("game").style.display = "block";
    document.getElementById("remainingGuesses").innerHTML = 7;
}

function check(){
    let number = document.getElementById("guess").value;
    if(number == null) return;
    insertedNumbers.push(number);
    document.getElementById("remainingGuesses").innerHTML = 7 - insertedNumbers.length;
    document.getElementById("guessedNumbers").innerHTML = insertedNumbers;
    let sug = document.getElementById("suggestion");
    if(number < randomNumber){
        sug.innerHTML = "Il numero è piu grande";
    }else if(number > randomNumber){
        sug.innerHTML = "Il numero è piu piccolo";
    }else{
        document.getElementById("outcome").innerHTML = "Hai vinto!";
        document.getElementById("endScreen").style.backgroundImage = "url('../assets/Screenshot 2025-07-10 000816.png')";
        document.getElementById("audio").src = "./assets/claps-with-cheers-audience.mp3";
        showEndScreen();
        return;
    }
    if(insertedNumbers.length == 7){
        document.getElementById("outcome").innerHTML = "Hai perso!";
        showEndScreen();
    }
}

function showEndScreen(){
    document.body.style.overflow = "hidden";
    document.body.style.padding = "0";
    document.querySelectorAll(".container").forEach(element => {
        element.style.display = "none";
    });
    document.getElementById("endScreen").style.display = "block";
    document.getElementById("audio").play();
}