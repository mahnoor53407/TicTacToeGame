let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#Reset");
let New = document.querySelector("#newgame");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#message");
let turn0 = true;

const WinPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];
const resetgame = () => {
  turn0 = true;
  msg.classList.add("hide");
  msgcontainer.classList.add("hide");

  enableboxes();
};
let count = 0;
boxes.forEach((box) => {
  box.addEventListener("click", (e) => {
    if (e.target.classList.contains("disabled")) return;

    if (turn0) {
      box.style.color = "red";
      box.innerText = "O";

      turn0 = false;
    } else {
      box.style.color = "green";
      box.innerText = "X";

      turn0 = true;
    }
    box.classList.add("disabled");
    count++;

    checkwinner();
  });
});
const disableboxes = () => {
  for (let box of boxes) {
    box.classList.add("disabled");
  }
};
const enableboxes = () => {
  for (let box of boxes) {
    box.classList.remove("disabled");
    box.innerText = "";
  }
};
const showvalue = (winner) => {
  msg.innerText = `Congratulations ! the winner is ${winner}`;
  msg.classList.remove("hide");
  msgcontainer.classList.remove("hide");

  disableboxes();
};

const draw = () => {
  if (count !== boxes.length) return;
  msg.innerText = `No one is winner .The match is draw`;
  msg.classList.remove("hide");
  msgcontainer.classList.remove("hide");
  disableboxes();
};
const checkwinner = () => {
  for (let win of WinPatterns) {
    let pos1 = boxes[win[0]].innerText;
    let pos2 = boxes[win[1]].innerText;
    let pos3 = boxes[win[2]].innerText;

    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {
        showvalue(pos1);
      } else {
        draw();
      }
    }
  }
};

const newgame = () => {
  turn0 = true;
  msgcontainer.classList.add("hide");
  enableboxes();
};
reset.addEventListener("click", resetgame);
New.addEventListener("click", newgame);
