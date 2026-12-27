export abstract class Beverage {
    description!: string;

    getDescription(): string {
        return this.description;
    };

    abstract cost(): number;
}


export abstract class CondimentDecorator extends Beverage {
    abstract getDescription(): string
    abstract cost(): number;
}

export class Espresso extends Beverage {

    constructor(description: string) {
        super();
        this.description = description;
    }

    cost(): number {
        return 10;
    }
}

export class HouseBlend extends Beverage {

    constructor(description: string) {
        super();
        this.description = description;
    }

    cost(): number {
        return 10;
    }
}

export class Mocha extends CondimentDecorator {
    beverage: Beverage

    constructor(beverage: Beverage) {
        super();
        this.beverage = beverage;
    }

    cost(): number {
        return this.beverage.cost() + 3;
    }

    getDescription(): string {
        return `${this.beverage.description}`;
    }
}