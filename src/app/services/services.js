const volumesUrl = "https://www.googleapis.com/books/v1/volumes";

async function fetchVolumeData(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Google Books retornou HTTP ${response.status}`);
  }
  return response.json();
}

export async function searchBooks(search, signal) {
  const data = await fetchVolumeData(
    `${volumesUrl}?q=${encodeURIComponent(search)}`,
    signal
  );
  if (data?.totalItems === 0) return [];
  if (!Array.isArray(data?.items)) {
    throw new Error("Resposta inesperada do Google Books");
  }
  return data.items.filter((book) => book?.id && book.volumeInfo);
}

export async function getBookDetails(id) {
  if (!id) throw new Error("O ID do livro é necessário para buscar os detalhes");
  return fetchVolumeData(`${volumesUrl}/${encodeURIComponent(id)}`);
}
