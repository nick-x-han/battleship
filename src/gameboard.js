import Ship from "./ship"

const GRID_SIZE = 10;

function initializeGrid() {
    let array = [...Array(GRID_SIZE)].map(() => Array(GRID_SIZE).fill(null));
    return array;
}

//consider no grid system; just ship coords and hit coords
export default class Gameboard {
    constructor() {
        this.grid = initializeGrid();
        //this array keeps track of all the boats, and then the grid will fill itself based on the index of each boat. 
        this.ships = [];
    }

    getGrid() {
        return this.grid;
    }

    getShip(index) {
        let ship = this.ships[index];
        if (ship) return ship;
        throw new Error("There is no ship at index " + index + ".");
    }

    #validatePlacement(squares) {
        return squares.every(square => {
            let [x, y] = square;
            return x >= 0 && x < GRID_SIZE && this.grid[x][y] === null;
        })
    }

    #getLine(start, length, vertical) {
        let [x, y] = start;
        let coords = [];
        for (let i = 0; i < length; i++) {
            let coord;
            if (vertical) coord = [x, y + i];
            else coord = [x + i, y];

            coords.push(coord);
        }
        return coords;
    }

    //the DOM will have visuals of each boat. a visual of a 2 length when placed on the board will call placeShip with positions based on where the visual boat is. This also means no rotate function is needed, and in fact the DOM will have something like that.
    //not sure whether to use length or positon[]; the former seems very good for the DOM. GOING WITH LENGTH b/c better guarantees that a diagonal boat isn't possible
    //either way, the DOM will correspond to the underlying board. when the visual boat is "placed", placeShip is called. each square corresponds to a specific point in the grid. 
    //FOR COLLISIONS, use -1 for hit points and null for unused points
    placeShip(start, length, vertical = false) {
        let line = this.#getLine(start, length, vertical);
        if (!this.#validatePlacement(line)) return null;

        let ship = new Ship(length);
        ship.vertical = vertical;
        this.ships.push(ship);
        let shipIndex = this.ships.length - 1;

        for (let square of line) {
            let [x, y] = square;
            this.grid[x][y] = shipIndex;
        }
        return ship;
    }

    receiveAttack(coord) {
        let [x, y] = coord;
        let coordValue = this.grid[x][y];
        //can't hit a ship twice in the same spot, as that part of the ship is gone. NEED TO DIFFERENTIATE HITS AND MISSES
        if (coordValue === "hit") return;
        if (coordValue >= 0) {
            this.ships[coordValue].hit();
            this.grid[x][y] = "hit";
        }
        else {
            this.grid[x][y] = "miss";
        }

        //if null, missed; if -1, illegal to hit same spot twice
        return coordValue;
    }

    allShipsSunk() {
        return this.ships.every(ship => ship.isSunk());
    }

    //instead of moveship, what if the DOM only actually places ships when the game starts, and just make DOM objects unable to overlap? OR the DOM doesn't check for overlap or out of bounds (partial out of bounds since it SHOULDN"T be possible to be fully out of bounds and place a dom objecg obviosuly), and you have a validate board button? THEN try to create a new board on every validateBoard
}