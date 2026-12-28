// inicializar constantes puntuaciones
let playerScore = 0;
let botScore = 0;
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
    for (let i=0; i<5; i++){
        let playerChoice = getPlayerChoice()
        let botChoice = getBotChoice()
        playRound(playerChoice,botChoice)
    }
    if (playerScore > botScore){
        console.log("Yoooooou win the game!!!!!")
    } else if (playerScore < botScore){
        console.log("You loseeeeeeee!!!!")
    }
    else{
        console.log("It's a draw!!!!!")
    }
    console.log("Your score: " + playerScore)
    console.log("Bot score: " + botScore)
    return
}