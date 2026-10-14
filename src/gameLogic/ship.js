class ship {

    #name;
    #length;
    #life;
    #sunk = false;

    constructor(name, length, life) {
        this.#name = name;
        this.#length = length;
        this.#life = life;
    }

    
    hit() {

        if(this.#life === 0) {
            this.#sunk = true;
            return;
        };

        this.#life--;
    }

    
    isSunk() {

        if(this.#sunk === true) {
            return true;
        } else {
            return false;
        }
    }

}


