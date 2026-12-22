import { isAllSunk } from "../gameLogic/ship.js";

export function gameController(players = []) {

    let activePlayer = players[0];

    function getActivePlayer() {
        return activePlayer;
    };

    function switchTurn() {
        
        if (activePlayer === players[0]) {
            activePlayer = players[1];
        } else {
            activePlayer = players[0];
        };
    };

    function checkWinner() {

        const isWinner = activePlayer === players[0] ? players[1] : players[0];
        const win = isAllSunk(isWinner) ? true : false;

        return win;
    }

    return {
        getActivePlayer,
        switchTurn,
        checkWinner
    };
};


