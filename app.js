let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector(".rst");

//new game
let newbtn=document.querySelector("#new-btn");
let msgcont=document.querySelector(".msg-container");
let mcont1=document.querySelector(".msgcont1");
let mcont2=document.querySelector(".msgcont2");
let msg=document.querySelector("#msg");
let msg2=document.querySelector("#msg2");
//to detect turn
let turnX=true;
//all winning possibilities
const wins=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

const enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};
const disableboxes= ()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
//reset game
const resetgame = () =>{
    turnX=true;
    cnt=0;
    enableboxes();
    msgcont.classList.add("hide");
    mcont1.classList.add("hide");
    mcont2.classList.add("hide");
};

const showWinner = (winner)=>{
    msg.innerText=`CONGO! WINNER IS ${winner}`;
    msgcont.classList.remove("hide");
    mcont1.classList.remove("hide");
    disableboxes();
};
const draw=()=>{
    msg2.innerText="GAME IS DRAW";
    msgcont.classList.remove("hide");
    mcont2.classList.remove("hide");
    disableboxes();
}
let foundwin=false;
const checkwinner=() =>{
    for(let pattern of wins){
        let val1=boxes[pattern[0]].innerText;
        let val2=boxes[pattern[1]].innerText;
        let val3=boxes[pattern[2]].innerText;
        if(val1!=""&&val2!=""&&val3!=""){
            if(val1===val2&&val2===val3){
                console.log("WINNER",val1);
                //disable all buttons
                //msg of winner displayed after game
                showWinner(val1);
                foundwin=true;
                return true;
            }
        }
    }
};
let cnt=0;
//button event => insert value according to turn then disable button and then check wins 
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("BUTTON IS CLICKED");
        if(turnX) {
            box.innerText="X";
            turnX=false;
        }
        else{
            box.innerText="O";
            turnX=true;
        }
        //disable button
        box.disabled=true;
        cnt++;
        //check winner after every input
        const won=checkwinner();
        if(!won&&cnt==9){
            draw();
        }
    });
});

//reset and newbutton game
resetbtn.addEventListener("click", resetgame);
newbtn.addEventListener("click", resetgame);
