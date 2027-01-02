// @ts-nocheck
// inicializar constantes puntuaciones
let playerScore = 0;
let botScore = 0;

// query the buttons
const rockButton = document.querySelector("#rock-btn")
const paperButton = document.querySelector("#paper-btn")
const scissorsButton = document.querySelector("#scissors-btn")

const buttons = document.querySelectorAll("button")

buttons.forEach(btn => {
    btn.addEventListener("click",() => playRound(btn.textContent.trim().toLowerCase(),getBotChoice()))
});



// juego
playGame()




// crear funcion get bot choice
function getBotChoice(){
    // 	crear un numero random
    let randomNumber = Math.floor(Math.random() * 100)
    // 	tres casos, menor que 0.33 menor que 0.66 menor que 0.99
    if (randomNumber <= 33) {
        return "rock"
    } else if (randomNumber <= 66) { 
        return "paper"
    } else
        {return "scissors"}
}
// crear funcion get player choice
function getPlayerChoice(){
    // 	promptear al jugador
    let choice = prompt("Rock, paper or scissors?").trim().toLowerCase()
    return choice
}
// funcion ronda
// 	parametros dos decisiones
function playRound(playerDecision,botDecision){
    // 	comparar
    if (playerDecision === botDecision){
        console.log("it's a draw")
        return
    }

    if (playerDecision === "rock"){
        if (botDecision === "paper"){
            botScore++
            console.log("You lose! Point for bot")
            return
        }
        else{
            playerScore++
            console.log("You win! Point for you")
            return
        }
    }
    if (playerDecision === "paper"){
        if (botDecision === "scissors"){
            botScore++
            console.log("You lose! Point for bot")
            return
        }
        else{
            playerScore++
            console.log("You win! Point for you")
            return
        }
    }
    if (playerDecision === "scissors"){
        if (botDecision === "rock"){
            botScore++
            console.log("You lose! Point for bot")
            return
        }
        else{
            playerScore++
            console.log("You win! Point for you")
            return
        }
    }
}
// funcion juego
// 	5  * funcion ronda
function playGame(){
    console.log("Welcome to the game!!!")
   
}