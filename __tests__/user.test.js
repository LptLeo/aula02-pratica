const { createUser } = require("../src/users");

describe("createUser()", () => {
  test("cria usuário com nome e idade", () => {
    const user = createUser("Alice", 30);
    // Primitivos: toBe para igualdade exata
    expect(user.name).toBe("Alice");
    expect(user.age).toBe(30);
    // Objeto completo: toEqual (id é aleatório, então expect.any)
    expect(user).toEqual({
      id: expect.any(Number),
      name: "Alice",
      age: 30,
      roles: ["user"],
      active: true,
    });
  });

  test("active é truthy", () => {
    const user = createUser("Bob", 25);
    expect(user.active).toBeTruthy();
  });

  test('roles contém "user"', () => {
    const user = createUser("Charlie", 22);
    expect(user.roles).toContain("user");
    expect(user.name).toContain("Char");
  });

  test("possui propriedades obrigatórias", () => {
    const user = createUser("Diana", 28);
    expect(user).toHaveProperty("id");
    expect(user).toHaveProperty("active", true);
  });

  test('roles NÃO contém "admin"', () => {
    const user = createUser("Eve", 20);
    expect(user.roles).not.toContain("admin");
  });

  test("lança erro se name vazio", () => {
    expect(() => createUser("", 20)).toThrow("Nome é obrigatório");
  });

  test("valida e-mail com regex", () => {
    const email = "suporte@empresa.com.br";
    expect(email).toMatch(/\.com/);
    expect(email).toMatch(/empresa/);
  });
});
