import { Player } from "../player.js";

describe("player module", () => {
    const player = new Player("name");

    test("expect getPlayerName() to return a string", () => {

        const mock = jest.fn(player => player.getPlayerName());

        expect(typeof mock(player)).toBe("string");
    })
})