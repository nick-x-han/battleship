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

    #validatePlacement(squares) {
        return squares.every(square => {
            let [x, y] = square;
            
        })
    }

    #getSquares(start, length, vertical) {
        let [x, y] = start;
        let coords = [];

    }

    //the DOM will have visuals of each boat. a visual of a 2 length when placed on the board will call placeShip with positions based on where the visual boat is. This also means no rotate function is needed, and in fact the DOM will have something like that.
    //not sure whether to use length or positon[]; the former seems very good for the DOM. GOING WITH LENGTH b/c better guarantees that a diagonal boat isn't possible
    //either way, the DOM will correspond to the underlying board. when the visual boat is "placed", placeShip is called. each square corresponds to a specific point in the grid. 
    placeShip(pos, length, vertical=false) {
        let [x, y] = pos;
        let ship = new Ship(length);
        ship.vertical = vertical;
        this.ships.push(ship);
        let shipIndex = this.ships.length - 1;
        for (let i = 0; i < length; i++) {
            if (ship.vertical) this.grid[x][y + i] = shipIndex;
            else this.grid[x + i][y] = shipIndex;
        }
        return true;
    }

    //instead of moveship, what if the DOM only actually places ships when the game starts, and just make DOM objects unable to overlap? OR the DOM doesn't check for overlap or out of bounds (partial out of bounds since it SHOULDN"T be possible to be fully out of bounds and place a dom objecg obviosuly), and you have a validate board button? THEN try to create a new board on every validateBoard
    moveShip(index, pos1, pos2) {
        
    }
}