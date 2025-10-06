import Ship from "./ship"
function initializeGrid() {
    let array = [...Array(10)].map(() => Array(10).fill(-1));
    return array;
}

export default class Gameboard {
    constructor() {
        this.grid = initializeGrid();
        //this array keeps track of all the boats, and then the grid will fill itself based on the index of each boat. 
        this.ships = [];
    }

    getGrid() {
        return this.grid;
    }

    #validateCoordinate() {

    }

    #addShip(x1, y1, x2, y2) {
        let length = Math.max(Math.abs(x1 - x2), Math.abs(y1 - y2)) + 1;
        let ship = new Ship(length);
        ship.vertical = false;
        if (x1 === x2) ship.vertical = true;
        this.ships.push(ship);
        return ship;
    }

    //the DOM will have visuals of each boat. a visual of a 2 length when placed on the board will call placeShip with positions based on where the visual boat is. This also means no rotate function is needed, and in fact the DOM will have something like that.
    placeShip(pos1, pos2) {
        let [x1, y1] = pos1;
        let [x2, y2] = pos2;
        let ship = this.#addShip(x1, y1, x2, y2);
        let shipIndex = this.ships.length - 1;
        for (let i = 0; i < ship.length; i++) {
            if (ship.vertical) this.grid[x1][y1 + i] = shipIndex;
            else this.grid[x1 + i][y1] = shipIndex;
        }
        return true;
    }

    moveShip(index, pos1, pos2) {
        
    }
}