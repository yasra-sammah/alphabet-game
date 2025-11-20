function homeSection(elementId){
    const homeSection = document.getElementById(elementId)
    homeSection.classList.add('hidden')

   
}

function showPlaySection(elementId){
    const playSection = document.getElementById(elementId)
    playSection.classList.remove('hidden')
}

function addBgColor(elementId){
    const addColor = document.getElementById(elementId)
    addColor.classList.add('bg-orange-400')
}

function removeBgColor(elementId){
    const removeColor = document.getElementById(elementId)
    removeColor.classList.remove('bg-orange-400')
}

function getUpdateScore(elementId){
    const scoreElement = document.getElementById(elementId)
    const score = scoreElement.innerText
    const intScore = parseInt(score)
    return intScore
}

function getScoreElement(elementId , value){
   const scoreElement = document.getElementById(elementId)
   scoreElement.innerText = value
   
}

// get alphabet
function getAlphabet(){
    // get alphabets
    const alphabets = 'abcdefghijklmnopqrstuvwxyz'
     const alphabet = alphabets.split('')
    // console.log(alphabet)

    // get random alphabet;
    const randomNum = Math.random()*25
    const roundNum = Math.round(randomNum)
    

    const alphabetIndex = alphabet[roundNum]
    // console.log(roundNum , alphabetIndex)
    return alphabetIndex

}
