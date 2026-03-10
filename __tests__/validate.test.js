const { isValidEmail, requireMinLength } = require("../src/validate");

describe("isValidEmail", () => {
  test("retorna false se não for string", () => {
    expect(isValidEmail(123)).toBe(false);
    expect(isValidEmail(null)).toBe(false);
  });

  test("retorna false para e-mail invalido", () => {
    expect(isValidEmail("nao-e-email")).toBe(false);
    expect(isValidEmail("sem@ponto")).toBe(false);
  });

  test("retorna true para e-mail válido", () => {
    expect(isValidEmail("teste@email.com")).toBe(true);
  });
});

describe("requireMinLength", () => {
  test("lança INVALID_TYPE se não for string", () => {
    expect(() => requireMinLength(123, 5)).toThrow("INVALID_TYPE");
  });

  test("lança MIN_LENGTH se string for curta demais", () => {
    expect(() => requireMinLength("abc", 5)).toThrow("MIN_LENGTH");
  });

  test("retorna true se string atender o mínimo", () => {
    expect(requireMinLength("abcde", 5)).toBe(true);
    expect(requireMinLength("abcdef", 5)).toBe(true);
  });
});
