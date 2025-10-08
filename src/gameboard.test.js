import Gameboard from "./gameboard";
describe("Gameboard", () => {
    let board;
    let grid;

    beforeEach(() => {
        board = new Gameboard();
        grid = board.getGrid();
    });
    test("gameboard has correct size", () => {
        expect(grid.length).toBe(10);
        expect(grid[0].length).toBe(10);
    })
    test('gameboard initialized with null', () => {
        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid[i].length; j++) {
                expect(grid[i][j]).toBe(null);
            }
        }
    })
    test('can place a horizontal ship on the field', () => {
        board.placeShip([0, 0], 2);
        expect(grid[0][0]).toBe(0);
        expect(grid[1][0]).toBe(0);
        expect(grid[0][1]).toBe(null);
    })

    test('can place a vertical ship on the field', () => {
        board.placeShip([0, 0], 2, true);
        expect(grid[0][0]).toBe(0);
        expect(grid[0][1]).toBe(0);
        expect(grid[1][0]).toBe(null);
    })

    test("can't place two overlapping ships; return null", () => {
        board.placeShip([0, 0], 2, true);
        expect(board.placeShip([0, 0], 2)).toBe(null);
    })

    test("can place two ships in different places, return the ship", () => {
        board.placeShip([0, 0], 2, true);
        expect(board.placeShip([0, 2], 2, true)).toBe(board.getShip(1));
    })

    test("can't place ships out of bounds", () => {
        expect(board.placeShip([9, 0], 1)).toBe(board.getShip(0));
        expect(board.placeShip([9, 0], 2)).toBe(null);
        expect(board.placeShip([15, 5], 1)).toBe(null);
    })

    test("throws error when getting nonexistent ship", () => {
        expect(() => board.getShip(0)).toThrow("There is no ship at index 0.");
    })

    test("board can send hit information to ships", () => {
        let ship = board.placeShip([0, 0], 2);
        ship.hit = jest.fn();
        board.receiveAttack([0, 0]);
        expect(ship.hit).toHaveBeenCalled();
    })

    test("hitting an already hit part of the ship will not trigger ship.hit() twice", () => {
        let ship = board.placeShip([0, 0], 2);
        ship.hit = jest.fn();
        board.receiveAttack([0, 0]);
        board.receiveAttack([0, 0]);
        expect(ship.hit).toHaveBeenCalledTimes(1);
    }) 

    test("hitting a ship twice triggers ship.hit() twice", () => {
        let ship = board.placeShip([0, 0], 2);
        ship.hit = jest.fn();
        board.receiveAttack([0, 0]);
        board.receiveAttack([1, 0]);
        expect(ship.hit).toHaveBeenCalledTimes(2);
    })

    test("allShipsSunk() returns true when all ships are sunk", () => {
        let ship1 = board.placeShip([0, 0], 2);
        let ship2 = board.placeShip([1, 5], 3, true);
        board.receiveAttack([0, 0]);
        board.receiveAttack([1, 0]);
        board.receiveAttack([1, 5]);
        board.receiveAttack([1, 6]);
        board.receiveAttack([1, 7]);
        expect(board.allShipsSunk()).toBe(true);
    })

    test("allShipsSunk() returns false when ships remain", () => {
        let ship1 = board.placeShip([0, 0], 2);
        let ship2 = board.placeShip([1, 5], 3, true);
        board.receiveAttack([0, 0]);
        board.receiveAttack([1, 0]);
        board.receiveAttack([1, 5]);
        board.receiveAttack([1, 6]);
        board.receiveAttack([1, 6]);
        expect(board.allShipsSunk()).toBe(false);
    })

    test("a square with a boat on it being hit changes its value to 'hit'", () => {
        board.placeShip([0, 0], 2);
        board.receiveAttack([0, 0]);
        expect(grid[0][0]).toBe("hit");
    })

    test("an empty square being hit changes its value to 'miss'", () => {
        board.receiveAttack([0, 0]);
        expect(grid[0][0]).toBe("miss");
    })
})