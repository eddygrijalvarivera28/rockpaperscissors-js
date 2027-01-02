// @ts-nocheck
// inicializar constantes puntuaciones
let playerScore = 0;
let botScore = 0;

// query the buttons and event listener
const rockButton = document.querySelector("#rock-btn")
const paperButton = document.querySelector("#paper-btn")
const scissorsButton = document.querySelector("#scissors-btn")

const buttons = document.querySelectorAll("button")

buttons.forEach(btn => {
    btn.addEventListener("click",() => playRound(btn.textContent.trim().toLowerCase(),getBotChoice()))
});

// write to div
const textBox = document.querySelector("div")
textBox.addEventListener('game',(e) => {
    let para = document.createElement('p')
    para.textContent = e.detail.message
    textBox.appendChild(para)
    return
})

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
        textBox.dispatchEvent(draw)
        return
    }

    if (playerDecision === "rock"){
        if (botDecision === "paper"){
            botScore++
            textBox.dispatchEvent(botWin)
            return
        }
        else{
            playerScore++
            textBox.dispatchEvent(playerWin)
            return
        }
    }
    if (playerDecision === "paper"){
        if (botDecision === "scissors"){
            botScore++
            textBox.dispatchEvent(botWin)
            return
        }
        else{
            playerScore++
            textBox.dispatchEvent(playerWin)
            return
        }
    }
    if (playerDecision === "scissors"){
        if (botDecision === "rock"){
            botScore++
            textBox.dispatchEvent(botWin)
            return
        }
        else{
            playerScore++
            textBox.dispatchEvent(playerWin)
            return
        }
    }
}
// funcion juego
// 	5  * funcion ronda
function playGame(){
    textBox.textContent += ("Welcome to the game!!!\n")
   
}

let playerWin = new CustomEvent('game',{
    detail: {
    message: "You win!\n"
    },
})
let botWin = new CustomEvent('game',{
    detail: {
    message: "You lose, the bot has beat you!\n"
    },
    
})
let draw = new CustomEvent('game',{
    detail: {
    message: "It's a draw\n"
    },
})