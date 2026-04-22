class Polygon {
    constructor(height, width) {
        if (this.constructor === Polygon){
            throw new Error("Polygon is an abstract Class");
        }
        this.height = height;
        this.width = width;
    }

    getArea() {
        throw new Error("getArea() must be implemented");
    }

    draw(ctx) {
        throw new Error("draw(ctx) must be implemented");
    }

    toString() {
        throw new Error("toString() must be implemented");
    }
}

export class Rectangle extends Polygon {
    constructor(height, width) {
        super(height, width);
    }

    getArea() {
        let area = this.height * this.width;
        return area;
    }

    toString() {
        let area = this.getArea();
        let result = "Rectangle height=" + this.height + ", width=" + this.width + ", area=" + area;
        return result;
    }

    draw(ctx) {
        ctx.fillRect(10, 10, this.width, this.height);
    }
}

export class Square extends Rectangle {
    constructor(side) {
        super(side, side);
    }

    toString() {
        let area = this.getArea();
        let result = "Square side=" + this.height + ", area=" + area;
        return result;
    }
}

export class Triangle extends Polygon {
    constructor(base, height) {
        super(height, base);
    }

    getArea() {
        let area = 0.5 * this.height * this.width;
        return area;
    }

    toString() {
        let area = this.getArea();
        let result = "Triangle base=" + this.width + ", height=" + this.height + ", area=" + area;
        return result;
    }

    draw(ctx) {
        let x1 = 350; 
        let y1 = 250 - this.height / 2;
        let x2 = 350 - this.width / 2;
        let y2 = 250 + this.height / 2;
        let x3 = 350 + this.width / 2;
        let y3 = 250 + this.height / 2;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x3, y3);
        ctx.fill();
        ctx.stroke();
    }
}

export class Circle extends Polygon {
    constructor(radius) {
        super(radius, radius);
        this.radius = radius;
    }

    getArea() {
        let area = Math.PI * this.radius * this.radius;
        return area;
    }

    toString() {
        let area = this.getArea();
        let result = "Circle radius=" + this.radius + ", area=" + area;
        return result;
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(350, 250, this.radius, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
    }
}