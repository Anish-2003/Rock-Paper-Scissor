let userScore=0;
let compScore=0;

const choices = document.querySelectorAll(".choice");
let msg = document.getElementById('msg');


const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#computer-score");

const gencompChoice = () =>{
    const option = ['rock','paper','scissor'];
    const index = Math.floor(Math.random()*3);
    return option[index];
};

const drawGame =()=>{
msg.innerText="game draw/play Again!";
msg.style.backgroundColor= "#081b31";
};

const showWinner = (userWin,userChoice,Comp_choice) =>{
    userScore++;
    userScorePara.innerText=userScore;
    if(userWin){
        console.log("you win");
        msg.innerText=`you win! your ${userChoice} beats ${Comp_choice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScorePara.innerText = compScore;
        console.log("you lose!");
        msg.innerText=`you lose! ${Comp_choice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
};


const playGame = (userChoice) =>{
    console.log("user choice = ", userChoice);
    const Comp_choice = gencompChoice();
    console.log("computer choice = ", Comp_choice);
    if(userChoice === Comp_choice){
        drawGame();
    }
    else{
       let userWin=true;
        if(userChoice==="rock"){
            userWin = Comp_choice === "paper" ? false : true;
        }
        else if(userChoice==="paper"){
            userWin = Comp_choice === "scissor" ? false : true;
        }
        else{
            userWin = Comp_choice === "rock" ? false : true;
        }
        showWinner(userWin,userChoice,Comp_choice);
    }
    
};

choices.forEach((choice) => {
    choice.addEventListener("click",() =>{
    const userChoice=choice.getAttribute("id");
    playGame(userChoice);
   });
});




