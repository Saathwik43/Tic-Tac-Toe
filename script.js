let boxes= document.querySelectorAll(".box");  // To access all the boxes
let reset_btn= document.querySelector("#reset"); //access reset button
let newGame_btn= document.querySelector("#newGame"); //access new game button
let msgcontainer= document.querySelector(".msg-container"); //access message container
let message= document.querySelector("#msg"); //access message element
let turn= document.querySelector("#status"); //access turn status element

const winpattern=[
    [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]
];

let turnO=false;
// Initially, it's Player X's turn

//GamePlay
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.textContent="O";
            turn.textContent="Player X's turn";
        }else{
            box.textContent="X";
            turn.textContent="Player O's turn";
        }
        turnO=!turnO;
        box.disabled=true;
        checkWinner();
    });
});

//Logic to check for winner
const checkWinner = () => {
    let isDraw = true;

    // Check for winner
    for (let pattern of winpattern) {
        let ps1 = boxes[pattern[0]].innerText;
        let ps2 = boxes[pattern[1]].innerText;
        let ps3 = boxes[pattern[2]].innerText;
        
        if (ps1 != "" && ps2 != "" && ps3 != "") {
            if (ps1 === ps2 && ps2 === ps3) {
                showWinner(ps1, false);
                return;
            }
        }
    }
    // Check for draw - if any box is empty, it's not a draw yet
    for (let box of boxes) {
        if (box.innerText === "") {
            isDraw = false;
            break;
        }
    }
    // If all boxes are filled and no winner, it's a draw
    if (isDraw) {
        showWinner("", true);
    }
};
//Logic to display the winner
const showWinner=(winner,isDraw)=>{
    if(isDraw){
        message.innerText=`It's a draw!`;
    }else{
        message.innerText=`Player ${winner} wins!`;
    }
    msgcontainer.classList.remove("hide");
    disableBoxes();
};

// Disable all boxes to enter values
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
//Enable all boxes to accept values
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

//Reset the game is necessary
const resetGame=()=>{
    turnO=false;
    enableBoxes();
    msgcontainer.classList.add("hide");
    turn.textContent="Player X's turn";
};

reset_btn.addEventListener("click",resetGame);
newGame_btn.addEventListener("click",resetGame);


