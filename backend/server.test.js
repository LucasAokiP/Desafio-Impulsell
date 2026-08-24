const request = require("supertest");
const app = require("./server");

describe("API de Leads", () => {
  it("Deve retornar 404 ao tentar contatar um lead inexistente", async () => {
    const res = await request(app).patch("/leads/ID_FALSO/contact");
    expect(res.statusCode).toEqual(404);
  });

  it('Deve atualizar o status para "contacted" e preencher a data', async () => {
    const res = await request(app).patch("/leads/lead_001/contact");
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toBe("contacted");
    expect(res.body.lastContactAt).not.toBeNull();
  });
});
