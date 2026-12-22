import { checkBoardEdges } from "../utility/util.js";
import { Ship } from "./ship.js";

export class GameBoard {

    #board = [];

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

                    
                    if(i === 0) {
                        if(board[x]?.[temp - 1] !== undefined) {
                            return
                        }
                    }

                    if(i === length) {

                        if(board[x]?.[temp + 1] !== undefined) {
                            return;
                        }
                    }

                    // check if the target space can accommodate the ship without collision and atleast leave a single row between two ships
                    if(x - 1 !== -1) {
                        if(board[x][temp] !== undefined || board[x+1]?.[temp] !== undefined || board[x-1][temp] !== undefined) {
                            return false;
                        } 

                    } else {
                        if(board[x][temp] !== undefined || board[x+1][temp] !== undefined) {
                            return false;
                        } 
                       
                    }
                    temp++;
                }

                for(let i = 0; i < length; i++) {
                    board[x][y + i] = ship;
                }
                

                let validPlacement = {
                    coord: coord,
                    placement: orientation,
                };

                return validPlacement;
            },

            vertical: function() {

                let temp = x;
                for(let i = 0; i <= length; i++) {

                    // check board edges for invalid placement

                    if(checkBoardEdges(temp) === false) {
                        return;
                    }

                    if (checkBoardEdges(x + 1) === false) {
                        return;
                    }

                    if(i === 0) {

                        if(board[temp - 1]?.[i] !== undefined) {
                            return
                        }
                    }

                    if(i === length) {

                        if(board[y + 1]?.[i] !== undefined) {
                            return;
                        }
                    }

                    if(y - 1 !== -1) {

                        if(board[temp][y] !== undefined || board[temp][y+1] !== undefined || board[temp][y-1] !== undefined) {
                            return false;
                        }

                    } else {

                        if(board[temp][y] !== undefined || board[temp][y+1] !== undefined) {
                            return false
                        }

                    }

                    temp++;
                }

                for(let i = 0; i < length; i++) {
                    board[x + i][y] = ship;
                } 
                

                let validPlacement = {
                    coord: coord,
                    placement: orientation,
                };

                return validPlacement;
            }
        }

        return placement[orientation]();
    }

    receiveAttack(coord) {

        let [x, y] = coord;

        const board = this.getBoard();

        if(board[x][y] !== undefined) {
            if(typeof(board[x][y]) === "object") {

                board[x][y].hit();

                const targetShip = board[x][y];
                return targetShip;
            }
        }

        return false;
    }
};



export function clearShipOnBoard(board, ship) {

    board.forEach((boardRow, rowIndex) => {
        boardRow.forEach((boardCell, cellIndex) => {

            if(boardCell?.getName() === ship.getName()) {
                board[rowIndex][cellIndex] = undefined;
            }
        })
    })
}


export function createBoard() {
    return new GameBoard();
}


