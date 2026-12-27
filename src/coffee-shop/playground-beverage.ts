import {Espresso, HouseBlend, Mocha} from "./beverage.js";

export class CoffeeShop {
    beverage = new Espresso('tasty espresso !');

    beverage2 = new HouseBlend('tasty house blend !');

    beverage3 = new Mocha(this.beverage2);
    beverage4 = new Mocha(this.beverage3);  // double Mocha

}