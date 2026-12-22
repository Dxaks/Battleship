import { createPlayers } from "../gameLogic/player.js"
import battleShipImage from "../asset/battleship-game.png"
import { gameController } from "./gameController.js";
import { convertoCoordArray } from "../utility/util.js";
import { clearShipOnBoard } from "../gameLogic/gameBoard.js";
import { sunk } from "../gameLogic/ship.js";


export function renderHomePage(container) {

    container.innerHTML = `

        <h1>Battleship Game</h1>

        <p>A strategy type guessing game for two players</p>
        <p>Sink the enemy ships before they sink you</p>

        <img src="${battleShipImage}">

        
        <form action="">
            <input type="text" name="playerName" placeholder="Enter player name">
            <button>Save</button>
        </form>          
    `;

    const form = container.querySelector("form")    
    form.addEventListener("submit", (e) => {

        handleSubmitName(e, container);

    });
}


function handleSubmitName(e, container) {

    e.preventDefault();

    const formData = new FormData(e.target);
    const playerName = formData.get("playerName");

    
    if(!playerName) return;

    const players = Object.values(createPlayers(playerName));

   renderGameContainersForEachPlayer(container, players);

};


function renderGameContainersForEachPlayer(container, players = []) {

    container.innerHTML = `

        <div class="game-display">

        </div>

        <button class="start-btn">Start</button>

    `;

    const gameDisplay = container.querySelector(".game-display");

    players.forEach((player) => {

        let playerName = player.getPlayerName();

        gameDisplay.innerHTML += `
            <div class="wrapper">
                <p class="player-title">${playerName}</p>
                <section class="${playerName}">
                    <header></header>
                    <aside></aside>
                    <main class="${playerName}"></main> 
                </section> 
                <div class="ships-container ${playerName}"></div> 
            </div>     
        `;   

        const section = container.querySelector(`.${playerName}`)
      
        let header = section.querySelector("header")
        let aside = section.querySelector("aside")
  
        let headerContent = "ABCDEFGHIJ";

        headerContent.split("").forEach(element => {
            
            let para = document.createElement("p");
            para.textContent = element;
            header.appendChild(para);

        });

        for (let i = 0; i < headerContent.length; i++) {
            let para = document.createElement("p");
            para.textContent = i + 1;
            aside.appendChild(para);
        }

        let main = gameDisplay.querySelector(`.${player.getPlayerName()} main`);

        for (let i = 0; i < 10 * 10; i++) {

            const boardCell = document.createElement("div");
            boardCell.className = "board-cell";
            boardCell.dataset.id = i;  

            main.appendChild(boardCell);
        }

        const playerShipsContainer = container.querySelector(`.ships-container.${playerName}`);


        // append player ships to their container

        const ships = Object.values(player.getPlayerShips());

        ships.forEach((ship) => {

            const shipElement = document.createElement('div');

            shipElement.className = `${ship.getName()}`;
            shipElement.classList.add("ship")
            shipElement.dataset.owner = `${playerName}`;
            shipElement.dataset.type = `${ship.getName()}`;

            shipElement.setAttribute("draggable", "true");

            playerShipsContainer.appendChild(shipElement)
        })

        if(playerName === "computer") {
            playerShipsContainer.remove();
        }
    })

    // we remove the ships elements for computer 

    dragPlacement(container, players[0]);

    startGame(container, players);
  
};


function randomizedPlacement(container, player) {

    const playerShips = player.getPlayerShips();

    let ships = Object.values(playerShips);

    let index = 0;

    while(index < ships.length) {

        let coord = [Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)];
        let placementType = ["horizontal", "vertical"];

        const validPlacement = player.placePlayerShip(ships[index], coord, placementType[Math.floor(Math.random() * 2)]);

        if(validPlacement) {

            if(player.getPlayerName() !== "computer") {

                const {coord, placement} = validPlacement;
                
                const shipsContainer = document.querySelector(`.ships-container.${player.getPlayerName()}`);

                const shipElement = shipsContainer.querySelector(`.${ships[index].getName()}`);

                const domBoard = container.querySelector(`section.${player.getPlayerName()} main`);

                domBoard.appendChild(shipElement);

                const row = coord[0] + 1;
                const col = coord[1] + 1;

                if(placement === "horizontal") {

                    shipElement.classList.add("dropped")
                    shipElement.style.gridRow = `${row} / ${row + 1}`;
                    shipElement.style.gridColumn = `${col} / span ${ships[index].getLength()}`;

                } else {

                    shipElement.classList.add("dropped")
                    shipElement.style.gridRow = `${row} / span ${ships[index].getLength()}`;
                    shipElement.style.gridColumn = `${col} / ${col + 1}`;

                }
            }

            index++
        }
    }
}


function dragPlacement(container, player) {

    const dragPlacementSaver = {};

    function getRecentCoord(ship) {
        return dragPlacementSaver[ship.getName()];
    };

    function addRecentCoord(ship, placementAddress) {
        dragPlacementSaver[ship.getName()] = placementAddress
    };


    const shipsContainer = container.querySelector(".ships-container");
    const shipsElement = shipsContainer.querySelectorAll(".ship");

    const board = container.querySelector("main");
    let shipElInsideBaord = null;
    const boardCells = board.querySelectorAll(".board-cell");

    let dragElement = null;
    let dropCell = null;


    shipsElement.forEach((shipElement) => {

        shipElement.addEventListener("dragstart", (e) => {

            dragElement = e.target;

        })
    })


    boardCells.forEach((cell) => {

        cell.addEventListener("dragover", (e) => {

            dropCell = e.target;

            if(!dragElement || !dropCell) return;

            e.preventDefault()        
        })
    })


    board.addEventListener("drop", () => {

        const ships = player.getPlayerShips();
        const playerBoard = player.getPlayerBoard();

        const targetShip = ships[dragElement.dataset.type];
        let dropCellCoord = convertoCoordArray(Number(dropCell.dataset.id));

        // we clear the recent drop of the ship incase its there while saving the recent drop coord so we rollback incase the latest drop failed.
        clearShipOnBoard(playerBoard, targetShip);

        const placement = "horizontal"

        const validPlacement = player.placePlayerShip(targetShip, dropCellCoord, placement);


        if(!validPlacement) {

            const recentCoord = getRecentCoord(targetShip);

            if(recentCoord) {
                player.placePlayerShip(targetShip, recentCoord.dropCellCoord, recentCoord.placement);

            }
            return;
        }

        addRecentCoord(targetShip, {dropCellCoord, placement});

        placeDomShipOnTheDomBoard(container, dragElement, targetShip, validPlacement, player);

        shipElInsideBaord = board.querySelectorAll(".ship");

        dragElement = null;
        dropCell = null;

        handleChangeOfOrientation();

    })


    // handle the change of orientation of any ship before the game start
    function handleChangeOfOrientation() {

        shipElInsideBaord.forEach((shipEl) => {

            shipEl.addEventListener("dblclick", (e) => {

                const shipName = shipEl.dataset.type;
                const shipObject = player.getPlayerShips()[shipName];
                const board = player.getPlayerBoard();

                const recentPlacement = getRecentCoord(shipObject);

                if(recentPlacement) {

                    clearShipOnBoard(board, shipObject);

                    const newPlacement = changeOrientation(recentPlacement.placement);

                    const changeOrientOnBoardEngine = player.placePlayerShip(
                        shipObject, 
                        recentPlacement.dropCellCoord, 
                        newPlacement
                    );

                    if(!changeOrientOnBoardEngine) {

                        player.placePlayerShip(shipObject, 
                            recentPlacement.dropCellCoord, 
                            recentPlacement.placement
                        )

                        return;
                    }

                    placeDomShipOnTheDomBoard(
                        container, 
                        shipEl, 
                        shipObject, 
                        changeOrientOnBoardEngine, 
                        player
                    )

                    addRecentCoord(shipObject, {
                        dropCellCoord: changeOrientOnBoardEngine.coord, 
                        placement: changeOrientOnBoardEngine.placement}
                    )
                }
            })
        })
    }
}


function placeDomShipOnTheDomBoard(container, shipElement, shipObject, validPlacement, player) {

    const {coord, placement} = validPlacement;

    const domBoard = container.querySelector(`section.${player.getPlayerName()} main`);

    domBoard.appendChild(shipElement);

    const row = coord[0] + 1;
    const col = coord[1] + 1;

    if(placement === "horizontal") {

        shipElement.classList.add("dropped")
        shipElement.style.gridRow = `${row} / ${row + 1}`;
        shipElement.style.gridColumn = `${col} / span ${shipObject.getLength()}`;

    } else {

        shipElement.classList.add("dropped")
        shipElement.style.gridRow = `${row} / span ${shipObject.getLength()}`;
        shipElement.style.gridColumn = `${col} / ${col + 1}`;

    }       
};


function changeOrientation(orientation) {
    const placement = orientation === "horizontal" ? "vertical" : "horizontal";
    return placement;
}


function startGame(container, players = []) {

    const shipsElement = container.querySelectorAll(".ship")

    const startBtn = container.querySelector(".start-btn");
    startBtn.addEventListener("click", () => {

        const finishedShipPlacement = container.querySelector(".ships-container div") ? false : true;

        if(!finishedShipPlacement) return;
        
        shipsElement.forEach((element) => {
            
            element.style.zIndex = 0;
        });


        let index = 0;

        while(index < players.length) {

            if(players[index].getPlayerName() === "computer") {
                randomizedPlacement(container, players[index])
            }

            index++;
        }

        playerMoves(players);

        startBtn.style.display = "none";
        renderSunkShipsContainer(players);
    });
};


function renderSunkShipsContainer(players = []) {

    const container = document.querySelector("#content");

    players.forEach((player) => {

        const displayDiv = document.createElement("div");
        displayDiv.className = "sunk-ships-div";
        displayDiv.classList.add(`${player.getPlayerName()}-sunk-ships`);

        const title = document.createElement("h2");
        title.textContent = "Sunk ships";
        displayDiv.appendChild(title);

        const ul = document.createElement("ul");
        displayDiv.appendChild(ul);

        container.appendChild(displayDiv);
    })
}


function addSunkShipToList(container, player, targetShip) {

    const ships = player.getPlayerShips();
    const ship = ships[targetShip.getName()]

    const lists = container.querySelector(`.${player.getPlayerName()}-sunk-ships ul`);
    
    const list = document.createElement("li");
    list.textContent = `${ship.getName()}`
    lists.appendChild(list);
}



function playerMoves(players = []) {

    const controller = gameController(players);

    const boards = document.querySelectorAll("main");

    boards.forEach((board) => {

        board.addEventListener("click", (e) => {

            const activePlayer = controller.getActivePlayer();
            const opponentPlayer = getOpponentPlayer(activePlayer, players);

            const boardCell = e.target;
            const boardCellCoord = convertoCoordArray(Number(boardCell.dataset.id))
            const board = e.target.parentElement;

            if(board.className === activePlayer.getPlayerName()) {
                return
            };

            if(activePlayer.successfullHit[boardCellCoord] || activePlayer.missedHit[boardCellCoord]) {
                return;
            }

                                displayWinner(activePlayer, () => {
                        renderGameContainersForEachPlayer(document.querySelector("#content"), players);
                    });

            const sendAttack = dropToken(boardCellCoord, activePlayer, opponentPlayer);

            if(sendAttack) {
                activePlayer.recordSuccessHit(boardCellCoord);
                boardCell.style.backgroundColor = "red";

                const checkSunk = sunk(sendAttack);
                if(checkSunk) {

                    addSunkShipToList(document.querySelector("#content"), opponentPlayer, sendAttack); 

                }
               
                const checkWin = controller.checkWinner();

                if (checkWin) {

                    displayWinner(activePlayer, () => {
                        renderGameContainersForEachPlayer(document.querySelector("#content"), players);
                    });
                }

            } else {
                activePlayer.recordMissedHit(boardCellCoord)
                boardCell.textContent = "x"
            }
            
            controller.switchTurn();

        // we simulate the computer move from here

        const opponent2 = getOpponentPlayer(controller.getActivePlayer(), players)

        let computerMove = autoMove(
            controller.getActivePlayer(),
            opponent2,
            controller,
            players
        );


        while(!computerMove) {

            computerMove = autoMove(
                controller.getActivePlayer(),
                getOpponentPlayer(controller.getActivePlayer(), players),
                players
            );
        }

        controller.switchTurn();

        })
    })
}




function autoMove(activePlayer, opponentPlayer, controller, players) {

    const boards = [...document.querySelectorAll("main")];

    const activeBoard = boards.find((board) => {
        return board.className !== "computer";
    });

    const randomCellId = Math.floor(Math.random() * 100);
    const boardCell = activeBoard.querySelector(`[data-id="${randomCellId}"]`);
    const boardCellCoord = convertoCoordArray(randomCellId);

    if(activePlayer.successfullHit[boardCellCoord] || activePlayer.missedHit[boardCellCoord]) {
        return false;
    };

    const sendAttack = dropToken(boardCellCoord, activePlayer, opponentPlayer)

    if(sendAttack) {
        activePlayer.recordSuccessHit(boardCellCoord);
        boardCell.style.backgroundColor = "red";

        const checkSunk = sunk(sendAttack);
        if(checkSunk) {

            addSunkShipToList(document.querySelector("#content"), opponentPlayer, sendAttack); 

        }
        
        const checkWin = controller.checkWinner();

        if (checkWin) {

            displayWinner(activePlayer, () => {
                renderGameContainersForEachPlayer(document.querySelector("#content"), players);
            });

            return false;
        }

    } else {
        activePlayer.recordMissedHit(boardCellCoord)
        boardCell.textContent = "x";
    }

    return true;
}


function dropToken(boardCellCoord, activePlayer, opponentPlayer) {
    return activePlayer.sendAttack(opponentPlayer, boardCellCoord);
}


function getOpponentPlayer(activePlayer, players = []) {

    const activePlayerName = activePlayer.getPlayerName();

    const opponent =  players.filter((player) => {
        return player.getPlayerName() !== activePlayerName
    });

    const  [player] = opponent;
    return player;
};


function displayWinner(winner, restartGameOnClick) {

    const dialog = document.createElement("dialog");

    dialog.innerHTML = `
        <h2>WINNER</h2>
        <P>${winner.getPlayerName()} Win the Battle</P>
        <button>x</button>
    `;
    const displayDiv = document.querySelector("#content .game-display");
    displayDiv.appendChild(dialog);

    dialog.showModal()

    dialog.addEventListener("click", (e) => {

        e.preventDefault();

        const targetBtn = e.target;
        const dialogBtn = dialog.querySelector("button")

        if(targetBtn === dialogBtn) {
            dialog.remove();

            restartGameOnClick();
        }; 
    })

    document.addEventListener("keydown", (e) => {

        const keyPress = e.key;

        if(keyPress === "Escape") {
            e.preventDefault();
        }
    })
}