"use client";

import { useState, useEffect } from "react";
import BookCard from "./components/BookCard";
import { Header } from "./components/Header";
import { searchBooks } from "./services/services";

export default function Home() {
  const [request, setRequest] = useState({ term: "Javascript" });
  const [books, setBooks] = useState([]);
  const [status, setStatus] = useState("loading");

  function handleSearch(term) {
    setStatus("loading");
    setRequest({ term: term.trim() || "Javascript" });
  }

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    searchBooks(request.term, signal)
      .then((results) => {
        if (signal.aborted) return;
        setBooks(results);
        setStatus("ready");
      })
      .catch(() => {
        if (!signal.aborted) setStatus("error");
      });
    return () => controller.abort();
  }, [request]);

  return (
    <main className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl p-8 justify-items-center grid gap-4">
      <Header onSearch={handleSearch} />
      <section aria-live="polite" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-black">
        {status === "loading" ? (
          <p>Carregando livros...</p>
        ) : status === "error" ? (
          <div className="col-span-full text-center">
            <p>Não foi possível consultar o Google Books.</p>
            <button type="button" className="mt-3 rounded bg-yellow-400 px-4 py-2" onClick={() => handleSearch(request.term)}>
              Tentar novamente
            </button>
          </div>
        ) : books.length ? (
          books.map((livro) => <BookCard key={livro.id} livro={livro} />)
        ) : (
          <p>Nenhum livro encontrado para essa pesquisa.</p>
        )}
      </section>
    </main>
  );
}
