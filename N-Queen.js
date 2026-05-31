const board = document.getElementById("board");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");

const size = 8;

/* CREATE BOARD */

createBoard();

function createBoard(){

    board.innerHTML = "";

    board.classList.remove("win");

    for(let row = 0; row < size; row++){

        for(let col = 0; col < size; col++){

            const cell = document.createElement("div");

            cell.classList.add("cell");

            /* CHESS COLORS */

            if((row + col) % 2 === 0){

                cell.classList.add("white");
            }
            else{

                cell.classList.add("green");
            }

            /* STORE POSITION */

            cell.dataset.row = row;
            cell.dataset.col = col;

            /* CLICK EVENT */

            cell.addEventListener("click", () => {

                toggleQueen(cell,row,col);
            });

            board.appendChild(cell);
        }
    }
}

/* PLACE OR REMOVE QUEEN */

function toggleQueen(cell,row,col){

    /* REMOVE QUEEN */

    if(cell.innerHTML !== ""){

        cell.innerHTML = "";

        message.textContent = "";

        board.classList.remove("win");

        return;
    }

    /* PLACE QUEEN */

    cell.innerHTML = '<span class="queen">♛</span>';

    /* CHECK CONFLICT */

    if(hasConflict(row,col)){

        cell.classList.add("conflict");

        board.classList.add("shake");

        message.textContent = "⚠ Conflict Detected";

        message.style.color = "#ff8080";

        setTimeout(() => {

            cell.innerHTML = "";

            cell.classList.remove("conflict");

            board.classList.remove("shake");

            message.textContent = "";

        },500);
    }
    else{

        message.textContent = "✅ Safe Placement";

        message.style.color = "#d6d6d6";

        checkWin();
    }
}

/* CHECK CONFLICT */

function hasConflict(row,col){

    const cells = document.querySelectorAll(".cell");

    for(let cell of cells){

        if(cell.innerHTML === "") continue;

        const r = Number(cell.dataset.row);
        const c = Number(cell.dataset.col);

        /* SKIP SAME CELL */

        if(r === row && c === col){

            continue;
        }

        /* SAME ROW */

        if(r === row){

            return true;
        }

        /* SAME COLUMN */

        if(c === col){

            return true;
        }

        /* SAME DIAGONAL */

        if(Math.abs(r - row) === Math.abs(c - col)){

            return true;
        }
    }

    return false;
}

/* CHECK WIN */

function checkWin(){

    const queens = document.querySelectorAll(".queen");

    if(queens.length === 8){

        message.textContent =
        "🎉 Congratulations! You solved N Queens";

        message.style.color = "#90ee90";

        board.classList.add("win");
    }
}

/* RESET BUTTON */

resetBtn.addEventListener("click", () => {

    createBoard();

    message.textContent = "";
});