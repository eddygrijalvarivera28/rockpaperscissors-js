// @ts-nocheck
// inicializar constantes puntuaciones
let playerScore = 0;
let botScore = 0;

const playerCount = document.querySelector('#playerScore')
const botCount = document.querySelector('#botScore')

// query the buttons and event listener
const buttons = document.querySelectorAll("button")

buttons.forEach(btn => {
    btn.addEventListener("click",() => {
        if (!check()){playRound(btn.textContent.trim().toLowerCase(),getBotChoice())}
        return
    })
});

// write to div
const textBox = document.querySelector("#textBox")

textBox.addEventListener('game',(e) => {
    let para = document.createElement('p')
    para.textContent = e.detail.message
    textBox.appendChild(para)
    return
})

// clear log
const clearBtn = document.querySelector("#clearBtn")
clearBtn.addEventListener('click',() => {
    textBox.replaceChildren();
    [playerScore, botScore] = [0,0]
    playerCount.textContent = "Player score: "
    botCount.textContent = "Bot score: "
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
            botCount.textContent = `Bot score:${++botScore}`
            textBox.dispatchEvent(botWin)
            return
        }
        else{
            playerCount.textContent = `Player Score: ${++playerScore}`
            textBox.dispatchEvent(playerWin)
            return
        }
    }
    if (playerDecision === "paper"){
        if (botDecision === "scissors"){
            botCount.textContent = `Bot score:${++botScore}`
            textBox.dispatchEvent(botWin)
            return
        }
        else{
            playerCount.textContent = `Player Score: ${++playerScore}`
            textBox.dispatchEvent(playerWin)
            return
        }
    }
    if (playerDecision === "scissors"){
        if (botDecision === "rock"){
            botCount.textContent = `Bot score:${++botScore}`
            textBox.dispatchEvent(botWin)
            return
        }
        else{
            playerCount.textContent = `Player Score: ${++playerScore}`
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

// events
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

function check(){
    if (playerScore >= 5){
        textBox.replaceChildren()
        let temp = document.createElement("p")
        temp.textContent = "You win!"
        textBox.appendChild(temp)
        return true
    }
    if (botScore >= 5){
        textBox.replaceChildren()
        let temp = document.createElement("p")
        temp.textContent = "GAME OVER"
        textBox.appendChild(temp)
        return true
    }
    return false
}