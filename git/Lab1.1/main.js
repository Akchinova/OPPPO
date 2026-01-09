const fs = require('fs');  // Подключение модуля fs

const Color = {
    RED: 'красный',
    ORANGE: 'оранжевый',
    YELLOW: 'желтый',
    GREEN: 'зеленый',
    LIGHTBLUE: 'голубой',
    BLUE: 'синий',
    VIOLET: 'фиолетовый'
};

function stringToColor(str) {
    switch (str.toLowerCase()) {
        case 'красный':
        case 'red': return Color.RED;
        case 'оранжевый':
        case 'orange': return Color.ORANGE;
        case 'желтый':
        case 'yellow': return Color.YELLOW;
        case 'зеленый':
        case 'green': return Color.GREEN;
        case 'голубой':
        case 'lightblue': return Color.LIGHTBLUE;
        case 'синий':
        case 'blue': return Color.BLUE;
        case 'фиолетовый':
        case 'violet': return Color.VIOLET;
        default: return Color.RED;
    }
}

// ===================== SHAPE =====================
function createShape(color, lastEditDate) {
    return {
        color: color,
        lastEditDate: lastEditDate,
        getType: function () { return "Фигура"; },
        getArea: function () { return 0; },
        getPerimeter: function () { return 0; },
        print: function () {},
        matchesCondition: function (condition) {
            if (condition.includes('color')) {
                return condition.includes(this.color);
            }
            if (condition.includes('date==')) {
                return this.lastEditDate === condition.split('==')[1];
            }
            if (condition.includes('date>')) {
                return this.lastEditDate > condition.split('>')[1];
            }
            if (condition.includes('date<')) {
                return this.lastEditDate < condition.split('<')[1];
            }
            return false;
        }
    };
}

// ===================== CIRCLE =====================
function createCircle(x, y, radius, color, date) {
    const shape = createShape(color, date);
    shape.x = x;
    shape.y = y;
    shape.radius = radius;
    shape.getType = function () { return "Круг"; };
    shape.getArea = function () { return Math.PI * this.radius ** 2; };
    shape.getPerimeter = function () { return 2 * Math.PI * this.radius; };
    shape.print = function () {
        console.log(`Тип: ${this.getType()}`);
        console.log(`  Центр: (${this.x}, ${this.y})`);
        console.log(`  Радиус: ${this.radius}`);
        console.log(`  Цвет: ${this.color}`);
        console.log(`  Дата редактирования: ${this.lastEditDate}`);
        console.log(`  Площадь: ${this.getArea().toFixed(2)}`);
        console.log(`  Периметр: ${this.getPerimeter().toFixed(2)}`);
    };
    shape.matchesCondition = function (condition) {
        if (condition.includes('radius>')) {
            return this.radius > parseFloat(condition.split('>')[1]);
        }
        if (condition.includes('radius<')) {
            return this.radius < parseFloat(condition.split('<')[1]);
        }
        return false;
    };
    return shape;
}

// ===================== RECTANGLE =====================
function createRectangle(x1, y1, x2, y2, color, date) {
    const shape = createShape(color, date);
    shape.x1 = x1; shape.y1 = y1; shape.x2 = x2; shape.y2 = y2;
    shape.getType = function () { return "Прямоугольник"; };
    shape.getArea = function () { return Math.abs((this.x2 - this.x1) * (this.y2 - this.y1)); };
    shape.getPerimeter = function () { return 2 * (Math.abs(this.x2 - this.x1) + Math.abs(this.y2 - this.y1)); };
    shape.print = function () {
        console.log(`Тип: ${this.getType()}`);
        console.log(`  Левый верхний угол: (${this.x1}, ${this.y1})`);
        console.log(`  Правый нижний угол: (${this.x2}, ${this.y2})`);
        console.log(`  Цвет: ${this.color}`);
        console.log(`  Дата редактирования: ${this.lastEditDate}`);
        console.log(`  Площадь: ${this.getArea().toFixed(2)}`);
        console.log(`  Периметр: ${this.getPerimeter().toFixed(2)}`);
    };
    shape.matchesCondition = function (condition) {
        if (condition.includes('area>')) {
            return this.getArea() > parseFloat(condition.split('>')[1]);
        }
        if (condition.includes('area<')) {
            return this.getArea() < parseFloat(condition.split('<')[1]);
        }
        return false;
    };
    return shape;
}

// ===================== TRIANGLE =====================
function createTriangle(x1, y1, x2, y2, x3, y3, color, date) {
    const shape = createShape(color, date);
    shape.x1 = x1; shape.y1 = y1; shape.x2 = x2; shape.y2 = y2; shape.x3 = x3; shape.y3 = y3;
    shape.getType = function () { return "Треугольник"; };
    shape.getArea = function () {
        return Math.abs((this.x1*(this.y2-this.y3) + this.x2*(this.y3-this.y1) + this.x3*(this.y1-this.y2))/2);
    };
    shape.getPerimeter = function () {
        const a = Math.hypot(this.x2-this.x1, this.y2-this.y1);
        const b = Math.hypot(this.x3-this.x2, this.y3-this.y2);
        const c = Math.hypot(this.x1-this.x3, this.y1-this.y3);
        return a + b + c;
    };
    shape.print = function () {
        console.log(`Тип: ${this.getType()}`);
        console.log(`  Точка 1: (${this.x1}, ${this.y1})`);
        console.log(`  Точка 2: (${this.x2}, ${this.y2})`);
        console.log(`  Точка 3: (${this.x3}, ${this.y3})`);
        console.log(`  Цвет: ${this.color}`);
        console.log(`  Дата редактирования: ${this.lastEditDate}`);
        console.log(`  Площадь: ${this.getArea().toFixed(2)}`);
        console.log(`  Периметр: ${this.getPerimeter().toFixed(2)}`);
    };
    return shape;
}

// ===================== CONTAINER =====================
function createShapeContainer() {
    return {
        shapes: [],
        addShape: function (shape) { this.shapes.push(shape); },
        removeShapes: function (condition) { this.shapes = this.shapes.filter(s => !s.matchesCondition(condition)); },
        printAll: function () {
            if (this.shapes.length === 0) { console.log("Контейнер пуст."); return; }
            console.log("\n=== Содержимое контейнера ===");
            this.shapes.forEach((s, i) => {
                console.log(`Фигура #${i + 1}`);
                s.print();
                console.log('');
            });
        }
    };
}

// ===================== COMMAND PROCESSOR =====================
function createCommandProcessor(container) {
    return {
        container: container,
        processFile: function (filename) {
            const data = fs.readFileSync(filename, 'utf-8'); // Чтение файла
            const lines = data.split(/\r?\n/);

            lines.forEach((line, index) => {
                line = line.trim();
                if (!line || line.startsWith('#')) return;

                if (line.startsWith('ADD')) {
                    const shape = this.parseAdd(line);
                    if (shape) {
                        this.container.addShape(shape);
                        console.log(`Строка ${index + 1}: Добавлена фигура`);
                    }
                } else if (line.startsWith('REM')) {
                    const before = this.container.shapes.length;
                    this.container.removeShapes(line.substring(4));
                    console.log(`Строка ${index + 1}: Удалено фигур: ${before - this.container.shapes.length}`);
                } else if (line === 'PRINT') {
                    console.log(`Строка ${index + 1}: Команда PRINT`);
                    this.container.printAll();
                } else {
                    console.log(`Строка ${index + 1}: Неизвестная команда`);
                }
            });
        },
        parseAdd: function (line) {
            const parts = line.split(/\s+/);
            try {
                switch (parts[1]) {
                    case 'circle':
                    case 'круг':
                        return createCircle(parseInt(parts[2]), parseInt(parts[3]), parseInt(parts[4]), stringToColor(parts[5]), parts[6]);
                    case 'rectangle':
                    case 'прямоугольник':
                        return createRectangle(parseFloat(parts[2]), parseFloat(parts[3]), parseFloat(parts[4]), parseFloat(parts[5]), stringToColor(parts[6]), parts[7]);
                    case 'triangle':
                    case 'треугольник':
                        return createTriangle(parseFloat(parts[2]), parseFloat(parts[3]), parseFloat(parts[4]), parseFloat(parts[5]), parseFloat(parts[6]), parseFloat(parts[7]), stringToColor(parts[8]), parts[9]);
                    default:
                        throw new Error('Неверная команда');
                }
            } catch (e) {
                console.error(`Ошибка при обработке команды: ${line}. Ошибка: ${e.message}`);
                return null;  // Возвращаем null, если возникла ошибка
            }
        }
    };
}

// ===================== MAIN =====================
const container = createShapeContainer();
const processor = createCommandProcessor(container);

console.log("=== Программа обработки геометрических фигур ===");
processor.processFile('commands1.txt');
console.log("=== Программа завершена ===");
