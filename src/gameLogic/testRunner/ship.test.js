import { Ship } from "../ship.js";


describe("ship module", () => {

    const ship = new Ship("name", 4, 4);

    test("expect get ship name", () => {
        expect(ship.getName()).toBe("name")
    })

    test("expect ship length to be integer number", () => {

        const shipLength = ship.getLength()
        const isInteger = Number.isInteger(shipLength);

        expect(typeof shipLength).toBe("number");
        expect(isInteger).toBe(true)

    })

    test("expect hit() to be boolean", () => {

        const myMock = jest.fn(callback => callback.hit())
        expect(typeof myMock(ship)).toBe("boolean");
    })

    test("expect sunk() to be boolean", () => {

        const myMock = jest.fn(callback => callback.isSunk());
        expect(typeof myMock(ship)).toBe("boolean")
    })

})