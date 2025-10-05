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
    test('can place a ship on the field and return true', () => {
        expect(board.placeShip([0, 0], [1, 0])).toBe(true);
        expect(grid[0][0]).toBe(0);
        expect(grid[1][0]).toBe(0);
    })

    test("can't place two ships in the same place", () => {

    })
})