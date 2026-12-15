import test from "node:test";
import assert from "node:assert/strict";
import { searchBooks, getBookDetails } from "../src/app/services/services.js";

test("codifica o termo e ignora registros incompletos", async (t) => {
  const book = { id: "1", volumeInfo: { title: "A & B" } };
  t.mock.method(globalThis, "fetch", async (url) => {
    assert.equal(new URL(url).searchParams.get("q"), "A & B");
    return Response.json({ items: [null, {}, { id: "2" }, book] });
  });
  assert.deepEqual(await searchBooks("A & B"), [book]);
});

test("uma busca sem resultados devolve uma lista vazia", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ totalItems: 0 }));
  assert.deepEqual(await searchBooks("xyz"), []);
});

test("propaga falhas HTTP para a interface", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 429 }));
  await assert.rejects(searchBooks("React"), /429/);
});

test("distingue resposta inválida de busca vazia", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ items: {} }));
  await assert.rejects(searchBooks("React"), /inesperada/);
});

test("rejeita detalhes sem identificador", async () => {
  await assert.rejects(getBookDetails(""), /ID do livro/);
});
