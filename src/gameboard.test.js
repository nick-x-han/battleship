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
    test('gameboard initialized with -1', () => {
        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid[i].length; j++) {
                expect(grid[i][j]).toBe(-1);
            }
        }
    })
    test('can place a horizontal ship on the field', () => {
        board.placeShip([0, 0], 2);
        expect(grid[0][0]).toBe(0);
        expect(grid[1][0]).toBe(0);
        expect(grid[0][1]).toBe(-1);
    })

    test('can place a vertical ship on the field', () => {
        board.placeShip([0, 0], 2, true);
        expect(grid[0][0]).toBe(0);
        expect(grid[0][1]).toBe(0);
        expect(grid[1][0]).toBe(-1);
    })

    test("can't place two ships in the same place; return false", () => {
        board.placeShip([0, 0], 2, true);
        expect(board.placeShip([0, 0], 2)).toBe(false);
    })
})