# BookHunt

[Explorar o catálogo](https://book-hunt-two.vercel.app/)

Aplicação de busca de livros com Next.js 15, React 19 e Tailwind CSS. A tela inicial consulta o Google Books por JavaScript. Digite um título ou autor para trocar a pesquisa e abra **Ver mais** para consultar os detalhes do livro.

## Busca e favoritos

- A busca distingue carregamento, lista vazia e falha da API. Em caso de erro, **Tentar novamente** repete a última consulta.
- Ao iniciar outra busca, a página cancela a anterior para evitar resultados fora de ordem.
- Os favoritos ficam no armazenamento local do navegador.

## Execução local

Use Node.js 22.12 ou superior.

```bash
git clone https://github.com/Luiz-de-Lima/BookHunt.git
cd BookHunt
npm install
npm run dev
```

Abra [localhost:3000](http://localhost:3000). A consulta ao catálogo depende da disponibilidade do Google Books.

## Verificação

Execute `npm test` para testar o [serviço de busca](src/app/services/services.js) com respostas simuladas, sem consumir a API. Use `npm run build` para gerar a aplicação de produção.
