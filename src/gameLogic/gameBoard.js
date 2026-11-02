import { getShips } from "./ship.js";

export class GameBoard {

    #board = [];

    missedAttack = {};
    successfullHit = {};

    constructor() {

        this.buildBoard();
    }

    buildBoard() {

        for(let i = 0; i < 10; i++) {
            this.#board.push(new Array(10).fill(undefined));
        }
    }

    getBoard() {
        return this.#board;
    }

    placeShip(ship, coord, orientation) {

        const board = this.getBoard();
        let [x,y] = coord;

        // check if the coordinate is not out of range;
        if(x > 9 || x < 0) {
            throw new Error("out of range horizontal placement");
        } else if(y > 9 || y < 0) {
            throw new Error("out of range vertical placement");
        }

        let length = ship.getLength();

        const placement = {
            
            horizontal: function() {

                let temp = y;
                for(let i = 0; i <= length; i++) {

                    if(x - 1  !== -1) {

                    // check if the target space can accommodate the ship without collision and atleast leave a single row between two ships

                    if(board[x][temp] !== undefined || board[x+1][temp] !== undefined || board[x-1][temp] !== undefined) {
                        throw new Error("invalid placement")
                    } 

                    temp++;

                    }
                }

                for(let i = 0; i < length; i++) {
                    board[x][y] = ship;
                    y++;
                }

            },
            vertical: function() {

                let temp = x;
                for(let i = 0; i <= length; i++) {

                    if(y - 1 !== -1) {

                    if(board[temp][y] !== undefined || board[temp][y+1] !== undefined || board[temp][y-1] !== undefined) {
                        throw new Error("invalid placement")
                    }

                    }

                    temp++;
                }

                for(let i; i < length; i++) {
                    board[x][y] = ship;
                    x++
                } 
            }
        }

        placement[orientation]();
    }

    receiveAttack(coord) {

        let [x, y] = coord;

        const board = this.getBoard();

        // check if the target position has already been hit
        if(this.successfullHit[board[x][y]]) {
            return false;
        }

        if(board[x][y] !== undefined) {
            if(typeof(board[x][y]) === "object") {
                board[x][y].hit();
                this.successfullHit[board[x][y]] = board[x][y]
                return true;
            }

            this.missedAttack[board[x][y]] = board[x][y];
            return false;
        }
    }

};


export function createBoard() {
    return new GameBoard();
}
