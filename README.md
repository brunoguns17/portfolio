# Portfólio — Bruno Gustavo

Site estático (HTML + CSS + JS puro, sem build) com todos os projetos públicos do GitHub, fotos, descrições e tecnologias.

## Estrutura

```
index.html              Página principal
design-system.html      Documentação viva do design system (cores, tipografia, espaço, componentes)
assets/css/tokens.css   Tokens do design system (fonte única de cor, tipo, espaço, raio, sombra, movimento)
assets/css/styles.css   Base + componentes (consomem apenas tokens)
assets/js/projects.js   DADOS: projetos, tecnologias e categorias  ← edite aqui
assets/js/main.js       Renderização, filtros, busca, modal, tema claro/escuro
assets/img/projects/    Screenshots dos projetos
```

## Adicionar ou editar um projeto

Abra `assets/js/projects.js` e adicione um objeto em `PROJECTS`:

```js
{
  id: "meu-projeto",
  name: "Meu Projeto",
  repo: "nome-do-repo-no-github",
  year: 2026,
  category: "web",            // desktop | mobile | web | academico
  featured: false,            // true = aparece em "Destaques"
  summary: "Uma frase.",
  description: ["Parágrafo 1", "Parágrafo 2"],
  tech: ["TypeScript", "React Native"],   // nomes de TECH (a seção Stack é calculada sozinha)
  images: [{ src: "assets/img/projects/foto.jpg", alt: "Descrição da imagem" }],
  live: "https://...",        // opcional
}
```

Projeto com código privado? Use `repo: null` — os links para o GitHub somem e aparece "Código privado".

Ícones de tecnologia ficam em `assets/img/tech/` e são ligados em `TECH` (campo `icon`). Ícones monocromáticos
(`mono: true`) precisam de duas versões: `<nome>-dark.svg` e `<nome>-light.svg`.

Sem imagens? Use `cover: { hue: 200, code: "trecho de código" }` e uma capa é gerada automaticamente.

## Rodar localmente

Basta abrir `index.html` no navegador. Ou, com servidor: `npx serve .`

## Publicar na Vercel

```
npx vercel          # ou importe a pasta/repositório em vercel.com
```
