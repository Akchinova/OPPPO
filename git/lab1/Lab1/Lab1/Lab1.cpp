#include <algorithm>
#include <cmath>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <locale>
#include <memory>
#include <sstream>
#include <string>
#include <vector>

constexpr double PI = 3.14159265358979323846;

//--------------------------------------------------
// Цвета
//--------------------------------------------------
enum class Color {
    RED,
    ORANGE,
    YELLOW,
    GREEN,
    LIGHTBLUE,
    BLUE,
    VIOLET
};

Color stringToColor(const std::string& value) {
    if (value == "красный" || value == "red") return Color::RED;
    if (value == "оранжевый" || value == "orange") return Color::ORANGE;
    if (value == "желтый" || value == "yellow") return Color::YELLOW;
    if (value == "зеленый" || value == "green") return Color::GREEN;
    if (value == "голубой" || value == "lightblue") return Color::LIGHTBLUE;
    if (value == "синий" || value == "blue") return Color::BLUE;
    if (value == "фиолетовый" || value == "violet") return Color::VIOLET;
    return Color::RED;
}

std::string colorToString(Color color) {
    switch (color) {
        case Color::RED: return "красный";
        case Color::ORANGE: return "оранжевый";
        case Color::YELLOW: return "желтый";
        case Color::GREEN: return "зеленый";
        case Color::LIGHTBLUE: return "голубой";
        case Color::BLUE: return "синий";
        case Color::VIOLET: return "фиолетовый";
    }
    default: return "неизвестный";
    }
}

//--------------------------------------------------
// Базовый класс Shape
//--------------------------------------------------
class Shape {
protected:
    Color color;
    std::string lastEditDate;

    static bool compare(const std::string& condition,
        const std::string& field,
        double value) {
        if (condition.find(field) == std::string::npos) return false;

        if (condition.find(">") != std::string::npos) {
            return value > std::stod(condition.substr(condition.find(">") + 1));
        }
        if (condition.find("<") != std::string::npos) {
            return value < std::stod(condition.substr(condition.find("<") + 1));
        }
        return false;
    }

public:
    Shape(Color c, std::string date)
        : color(c), lastEditDate(std::move(date)) {
    }

    virtual ~Shape() = default;

    virtual std::string getType() const = 0;
    virtual double getArea() const = 0;
    virtual double getPerimeter() const = 0;
    virtual void print() const = 0;

    virtual bool matchesCondition(const std::string& condition) const {
        if (condition.find("color") != std::string::npos) {
            return condition.find(colorToString(color)) != std::string::npos;
        }

        if (condition.find("date==") != std::string::npos) {
            return lastEditDate ==
                condition.substr(condition.find("==") + 2);
        }

        if (condition.find("date>") != std::string::npos) {
            return lastEditDate >
                condition.substr(condition.find(">") + 1);
        }

        if (condition.find("date<") != std::string::npos) {
            return lastEditDate <
                condition.substr(condition.find("<") + 1);
        }

        return false;
    }
};

//--------------------------------------------------
// Circle
//--------------------------------------------------
class Circle final : public Shape {
    int x;
    int y;
    int radius;

public:
    Circle(int cx, int cy, int r, Color c, const std::string& date)
        : Shape(c, date), x(cx), y(cy), radius(r) {
    }

    std::string getType() const override { return "Круг"; }

    double getArea() const override {
        return PI * radius * radius;
    }

    double getPerimeter() const override {
        return 2.0 * PI * radius;
    }

    bool matchesCondition(const std::string& condition) const override {
        if (compare(condition, "radius", radius)) return true;
        return Shape::matchesCondition(condition);
    }

    void print() const override {
        std::cout << "Тип: " << getType() << '\n'
            << "  Центр: (" << x << ", " << y << ")\n"
            << "  Радиус: " << radius << '\n'
            << "  Цвет: " << colorToString(color) << '\n'
            << "  Дата: " << lastEditDate << '\n'
            << "  Площадь: " << std::fixed << std::setprecision(2)
            << getArea() << '\n'
            << "  Периметр: " << getPerimeter() << "\n\n";
    }
};

//--------------------------------------------------
// Rectangle
//--------------------------------------------------
class Rectangle final : public Shape {
    double x1, y1, x2, y2;

public:
    Rectangle(double ax, double ay, double bx, double by,
        Color c, const std::string& date)
        : Shape(c, date), x1(ax), y1(ay), x2(bx), y2(by) {
    }

    std::string getType() const override { return "Прямоугольник"; }

    double getArea() const override {
        return std::abs((x2 - x1) * (y2 - y1));
    }

    double getPerimeter() const override {
        return 2.0 * (std::abs(x2 - x1) + std::abs(y2 - y1));
    }

    bool matchesCondition(const std::string& condition) const override {
        if (compare(condition, "area", getArea())) return true;
        return Shape::matchesCondition(condition);
    }

    void print() const override {
        std::cout << "Тип: " << getType() << '\n'
            << "  Координаты: (" << x1 << ", " << y1 << ") - ("
            << x2 << ", " << y2 << ")\n"
            << "  Цвет: " << colorToString(color) << '\n'
            << "  Дата: " << lastEditDate << '\n'
            << "  Площадь: " << std::fixed << std::setprecision(2)
            << getArea() << '\n'
            << "  Периметр: " << getPerimeter() << "\n\n";
    }
};

//--------------------------------------------------
// Triangle
//--------------------------------------------------
class Triangle final : public Shape {
    double x1, y1, x2, y2, x3, y3;

public:
    Triangle(double ax, double ay,
        double bx, double by,
        double cx, double cy,
        Color c, const std::string& date)
        : Shape(c, date),
        x1(ax), y1(ay), x2(bx), y2(by), x3(cx), y3(cy) {
    }

    std::string getType() const override { return "Треугольник"; }

    double getArea() const override {
        return std::abs(
            (x1 * (y2 - y3) +
                x2 * (y3 - y1) +
                x3 * (y1 - y2)) / 2.0);
    }

    double getPerimeter() const override {
        auto dist = [](double ax, double ay, double bx, double by) {
            return std::hypot(bx - ax, by - ay);
            };
        return dist(x1, y1, x2, y2) +
            dist(x2, y2, x3, y3) +
            dist(x3, y3, x1, y1);
    }

    bool matchesCondition(const std::string& condition) const override {
        if (compare(condition, "area", getArea())) return true;
        if (compare(condition, "perimeter", getPerimeter())) return true;
        return Shape::matchesCondition(condition);
    }

    void print() const override {
        std::cout << "Тип: " << getType() << '\n'
            << "  Точки: (" << x1 << ", " << y1 << "), ("
            << x2 << ", " << y2 << "), ("
            << x3 << ", " << y3 << ")\n"
            << "  Цвет: " << colorToString(color) << '\n'
            << "  Дата: " << lastEditDate << '\n'
            << "  Площадь: " << std::fixed << std::setprecision(2)
            << getArea() << '\n'
            << "  Периметр: " << getPerimeter() << "\n\n";
    }
};
