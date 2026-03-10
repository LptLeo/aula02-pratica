const { getUser } = require("../src/service");

describe("getUser", () => {
  test("retorna os dados do usuário quando a Promisse resolve", async () => {
    const apiClient = {
      get: jest.fn().mockResolvedValue({ data: { id: 1, name: "Ana" } }),
    };

    const result = await getUser(apiClient, 1);

    expect(result).toEqual({ id: 1, name: "Ana" });
    expect(apiClient.get).toHaveBeenCalledWith("/users/1");
  });

  test("propaga o erro quando a Promisse rejeita", async () => {
    const apiClient = {
      get: jest.fn().mockRejectedValue(new Error("Network error")),
    };

    await expect(getUser(apiClient, 1)).rejects.toThrow("Network error");
  });
});
