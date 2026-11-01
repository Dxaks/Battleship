class ShipManager {
    static ships = {};  
}

class Ship {

    #name;
    #length;
    #life;
    #sunk = false;

    constructor(name, length, life) {
        this.#name = name;
        this.#length = length;
        this.#life = life;
    }

    getName() {
        return this.#name;
    };

    getLength() {
        return this.#length
    }
    
    hit() {

        if(!this.#sunk) {
            this.#life--;
            return true
        }

        return false;
    }

    checkLife() {
        console.log(this.#life)
    }

    isSunk() {

        if(this.#life === 0) {
            this.#sunk = true;
            return true;
        }
        return false;
    }
}


export function getShipName(ship) {
    return ship.getName()
} 


export function hit(ship) {
    return ship.hit();
}


export function sunk(ship) {

    if(ship.isSunk()) {
        return ship;
    }
    return false;
}
    

export function isAllSunk(player, getAllShips) {
    let ships = getAllShips()
    let playerShips = ships[player.name]

    for (const ship of playerShips) {
        if(playerShips[ship].isSunk() === false) {
            return false;
        }
    }
    return true;
}


export function createShips(playerName) {
    ShipManager.ships[playerName] = {};

    const shipTypes = [
        {name: "carrier", length: 5, life: 5},
        {name: "battleship", length: 4, life: 4},
        {name: "cruiser", length: 3, life: 3},
        {name: "submarine", length: 3, life: 3},
        {name: "destroyer", length: 2, life: 2}
    ]

    shipTypes.forEach((ship) => {

        let newShip = new Ship(ship.name, ship.length, ship.life)
        ShipManager.ships[playerName][newShip.getName()] = newShip
    })  
}

export function getShips() {
    return ShipManager.ships
}
