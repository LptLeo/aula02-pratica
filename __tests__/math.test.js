const { sum, divide } = require("../src/math");

describe("Math functions", () => {
  test("sum: deve somar dois números", () => {
    // Arrange
    const a = 5,
      b = 7;

    // Act
    const result = sum(a, b);

    // Assert
    expect(result).toBe(12);
  });

  test("divide: caso feliz", () => {
    expect(divide(10, 2)).toBe(5);
  });

  test("divide: deve lançar erro ao dividir por zero", () => {
    expect(() => divide(10, 0)).toThrow("DIVIDE_BY_ZERO");
  });
});
