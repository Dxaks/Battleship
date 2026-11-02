import { createBoard } from "./gameBoard.js";
import { createShips, getShips } from "./ship.js";

export class Player {

    constructor(name) {
        this.name = name;

        // create sperate board for the player
        this.playerBoard = createBoard();

        // create ships for the player
        createShips(this.name);
    }

    getPlayerName() {
        return this.name;
    }

    getPlayerShips(playerName) {
        let ships = getShips();
        console.log(ships)
        return ships[playerName];
    }

    placePlayerShip(name, shipName, coord, orientation) {

        let playerShips = this.getPlayerShips(name);
        let targetShip = playerShips[shipName];
        this.playerBoard.placeShip(targetShip, coord, orientation)

    }

    sendAttack(player, coord) {
        const board = player.playerBoard; 
        return board.receiveAttack(coord);
    }

}

// const player1 = new Player("zaks");
// const player2 = new Player("nass");
// player1.placePlayerShip(player1.name, "destroyer", [0,0], "horizontal")

// console.log(player2.sendAttack(player1, [0,0]))

// const myShip = getShips()
// let destroyer = myShip["zaks"]["destroyer"]

// destroyer.checkLife()