function getAlphabetPress(event){
  const keyPressed = event.key;
  console.log("User key Pressed", keyPressed)
  

  // get the alphabet from the key pressed
  const currentAlphabetElement = document.getElementById('alphabet-show')
  const currentAlphabet = currentAlphabetElement.innerText
  const exceptAlphabet = currentAlphabet.toLowerCase();

  console.log(keyPressed, exceptAlphabet)

  if(keyPressed === exceptAlphabet){
    console.log("You Win The Game 🎉🎉")
    // update the score
    const currentScore = getUpdateScore('current-score')
    console.log("Current Score is:" , currentScore)

    const newScore = currentScore + 1;
    getScoreElement('current-score' , newScore)



    // const score = currentScore.innerText
    // const intNumber = parseInt(score)
    // console.log(intNumber)
    // defaulte score
    // then increase by 1
    // const newScore = intNumber + 1;
    // currentScore.innerText = newScore 
    // show new score
    


    removeBgColor(exceptAlphabet)
    continueGame()
  } else{
    console.log("Wrong Key Pressed ❌❌")
    // life score
    const decreseLife = getUpdateScore('current-life')
    const newLife = decreseLife -1;

    getScoreElement('current-life' , newLife)
    if(newLife === 0){
      gameOver();

    }

  
  }

}

// function finalScore(){
//   const finalScore = getUpdateScore('current-final-Score')
//   finalScore.innerText = finalScore
// }

document.addEventListener('keyup' , getAlphabetPress)

function continueGame(){
  const startGame = getAlphabet()
  console.log("your Alphabet is:" , startGame)

  const alphabetShow = document.getElementById("alphabet-show")
  alphabetShow.innerText = startGame;
  
  
  addBgColor(startGame)
}

function play(){
  homeSection('home-section')
  showPlaySection('play-section')  
  continueGame()
}

function gameOver(){
  homeSection('play-section')
  showPlaySection('score')
   const finalScore = getUpdateScore('current-score')
   console.log("Final Score is:" , finalScore)
   document.getElementById('current-final-Score' ).innerText = finalScore
}


function playAgain(){
  homeSection('score')
  showPlaySection('play-section')
  // reset score:
   getScoreElement('current-life' , 5)
   getScoreElement('current-score' , 0 )

   
}

