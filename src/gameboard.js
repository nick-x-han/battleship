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
        this.vertical = false;
    }

    getGrid() {
        return this.grid;
    }

    //the DOM will have visuals of each boat. a visual of a 2 length when placed on the board will call placeShip(x, y, 2). 
    placeShip(x, y, length) {
        let ship = new Ship(length);
        this.ships.push(ship);
        let shipIndex = this.ships.length - 1;
        for (let i = 0; i < length; i++) {
            this.grid[x + i][y] = shipIndex;
        }
        return true;
    }

    moveShip(x, y, index) {
        
    }

    rotateShip() {

    }
}