import { GameBoard } from "../gameBoard.js";

describe("gameBoard module", () => {

    const gameBoard = new GameBoard()

    test("expect gameBoard to have a 2D array of 10", () => {

        const mock = jest.fn(board => board.getBoard());
        const myMock = mock(gameBoard);

        // make sure the return value is array
        expect(Array.isArray(myMock)).toBe(true);

        // make sure the length of the array is 10
        expect(myMock.length).toBe(10);

        // make sure the length of the nested array is 10
        myMock.forEach(array => {
            expect(array.length).toBe(10);
        })
    })
})