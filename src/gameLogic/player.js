import { createBoard } from "./gameBoard.js";
import { createShips, getShips } from "./ship.js";

export class Player {

    successfullHit = {};
    missedHit = {};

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

    getPlayerBoard() {
        return this.playerBoard.getBoard();
    }

    getPlayerShips() {
        let ships = getShips();
        return ships[this.name];
    }

    placePlayerShip(targetShip, coord, orientation) {

        return this.playerBoard.placeShip(targetShip, coord, orientation)

    }

    sendAttack(player, coord) {
        const gameboard = player.playerBoard;
        return gameboard.receiveAttack(coord);
    }

    recordSuccessHit(coord) {
        const [x, y] = coord;
        this.successfullHit[`${x}-${y}`] = coord;
    }

    recordMissedHit(coord) {
        const [x, y] = coord;
        this.missedHit[`${x}-${y}`] = coord;
    }
}


export function createPlayer(playerName) {
    return new Player(playerName);
}


// this function create two players along with their game board and ships
// each player ships is stored inside the shipManager
export function createPlayers(player1Name, player2Name = "computer") {
    const player1 = createPlayer(player1Name);
    const player2 = createPlayer(player2Name);

    return {
        player1,
        player2
    }
};