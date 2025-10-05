import Ship from "./ship";
describe("Ship", () => {
    test("ship is not sunken when hit once", () => {
        let ship = new Ship(2);
        ship.hit();
        expect(ship.isSunk()).toBe(false);
    })
    test("ship is sunken when hit twice", () => {
        let ship = new Ship(2);
        ship.hit();
        ship.hit();
        expect(ship.isSunk()).toBe(true);
    })
})