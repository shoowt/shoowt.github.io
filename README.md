# Portfólio Pessoal — Marcos Gabriel Pires (@shoowt)

Site de portfólio pessoal publicado via **GitHub Pages** em [`https://shoowt.github.io`](https://shoowt.github.io).

Construído com **HTML, CSS e JavaScript puros** — sem frameworks pesados ou etapa de build — para carregamento rápido e manutenção simples.

## Estrutura do Projeto

```text
shoowt.github.io/
├── index.html        # Estrutura semântica e metadados (SEO / Open Graph)
├── css/
│   └── styles.css    # Tema dark carbon, layout responsivo e componentes
├── js/
│   ├── data.js       # Dados do perfil, projetos, stack, formação e contatos
│   └── main.js       # Terminal interativo, filtros, modal de detalhes e interações
└── favicon.svg       # Ícone da aba do navegador
```

## Como editar o conteúdo

Para adicionar novos projetos, atualizar sua bio, habilidades ou links de contato, basta editar o arquivo **`js/data.js`**.

### Adicionar um novo projeto

No array `projects` dentro de `js/data.js`, adicione um objeto no formato:

```js
{
  id: "meu-projeto",
  repoName: "meu-projeto",
  title: "Nome do Projeto",
  subtitle: "Subtítulo curto",
  category: "fullstack", // "fullstack" | "security" | "tools" | "frontend"
  categoryLabel: "Full-Stack",
  featured: false,
  year: "2026",
  accent: "#38bdf8",
  visualTag: "STACK • DESTAQUE",
  summary: "Resumo direto do projeto.",
  highlights: [
    "Ponto forte técnico 1",
    "Ponto forte técnico 2"
  ],
  tech: ["TypeScript", "Node.js"],
  repoUrl: "https://github.com/shoowt/meu-projeto",
  liveUrl: ""
}
```

## Como publicar atualizações

Depois de salvar suas alterações:

```powershell
git add .
git commit -m "Atualiza portfólio"
git push
```

O GitHub Pages publica as mudanças automaticamente em poucos minutos.
