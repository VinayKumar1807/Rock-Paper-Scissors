//  let userscore = 0;
//  let compscore = 0;
 
//  const choices = document.querySelectorAll(".choice");
//  const genCompChoice=()=>{
//     const options = ["rock","paper","scissors"];
//    const randIdx = Math.floor(Math.random()*3);
//    return options[randIdx];
//  }
//  const draw =()=>{
//      console.log("game was Draw ");
//  }
//  const showWinner = (userwin)=>{
//     if(userwin){
//         console.log("You Win!" );

//     }
//     else{
//         console.log("You lose!");
//     }
//  }
//  const playGame=()=>{
//     const compChoice = genCompChoice();
//     if(userchoice === compChoice){
//         //draw condition
//         draw();
//     }
//     else{
//         let userwin = true;
//         if(userchoice === "rock"){
//           userwin =  compChoice === "paper"?false:true;
//           }  elseif(userchoice === "paper") 
//            userwin =  compChoice === "scissors"?true:false;
//         } 
//             {
//                   userwin = compChoice=== "rock"?false:true;
//             }
        
//             showWinner(userwin);
//         }
    
//     choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//         const userchoice=choice.getAttribute("id");
//   console.log("choice was clicked",userchoice);
//    playGame(userchoice);
//     });
//     });
let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msg.innerText = "Game was Draw. Play again.";
  msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  //Generate computer choice
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    //Draw Game
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      //scissors, paper
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      //rock, scissors
      userWin = compChoice === "scissors" ? false : true;
    } else {
      //rock, paper
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
}); 