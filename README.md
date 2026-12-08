# estudo-react

Projetos de estudo de React, feitos acompanhando o curso da [Scrimba](https://scrimba.com/). Cada aula vira um projeto em sua própria pasta, e um menu lateral permite escolher qual abrir. No celular, o menu vira uma barra de abas no topo.

Publicado em: https://samuelaraag.github.io/estudo-react/

## Projetos

| Projeto | Pasta | Link direto | Situação |
| --- | --- | --- | --- |
| Fun Facts | `src/fun-facts/` | `#fun-facts` | Pronto (abre por padrão) |
| Travel Journal | `src/travel-journal/` | `#travel-journal` | Próxima aula, só com um item de exemplo |

## Como rodar

Requisitos:

- [Node.js](https://nodejs.org/) 24 (a mesma versão usada no deploy) e npm.
- Uma chave da API da NVIDIA (gerada em [build.nvidia.com](https://build.nvidia.com/)), para o Chef Claude gerar receitas. Sem ela, o resto do site funciona e o Chef Claude mostra o aviso de erro ao pedir uma receita.

Crie um arquivo `.env` na raiz do projeto com a chave:

```bash
NVIDIA_API_KEY=sua-chave-aqui
```

O `.env` está no `.gitignore` e não vai para o repositório. Em desenvolvimento, o proxy do Vite (`vite.config.js`) envia a chave para a API da NVIDIA, então ela nunca chega ao navegador. Em produção, quem guarda a chave é o Worker da Cloudflare (`worker/`), e o build usa a variável `VITE_API_URL` com o endereço dele.

```bash
npm install
npm run dev
```

Depois abra http://localhost:5173/estudo-react/ no navegador. O `/estudo-react/` no final é necessário por causa do `base` configurado no `vite.config.js`.

Para abrir direto em um projeto, use o hash na URL, por exemplo http://localhost:5173/estudo-react/#travel-journal.

### Outros comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o servidor de desenvolvimento com hot reload |
| `npm run build` | Gera a versão de produção na pasta `dist/` |
| `npm run preview` | Serve a pasta `dist/` localmente para conferir o build |
| `npm run lint` | Roda o ESLint no projeto |

## Estrutura

```
src/
├── index.jsx              ponto de entrada, renderiza o <App />
├── App.jsx                troca de projeto pelo hash da URL
├── ProjectMenu.jsx        menu lateral com o logo
├── index.css              reset global e estilo do menu
├── fun-facts/
│   ├── FunFacts.jsx       raiz do projeto
│   ├── Header.jsx
│   ├── MainContent.jsx
│   ├── Footer.jsx
│   ├── react-logo.svg
│   └── fun-facts.css
└── travel-journal/
    ├── TravelJournal.jsx  raiz do projeto
    ├── Header.jsx
    ├── Entry.jsx
    └── travel-journal.css
```

O menu não usa biblioteca de rotas: o projeto aberto é lido do hash da URL (`#fun-facts`, `#travel-journal`), então recarregar a página mantém a escolha.

O CSS de cada projeto fica aninhado dentro de uma classe raiz (`.fun-facts { ... }`, `.travel-journal { ... }`). Assim, nomes como `.header` e `.main` podem se repetir entre os projetos sem conflito.

## Adicionando um projeto novo

1. Crie uma pasta em `src/` com o nome do projeto, por exemplo `src/meu-projeto/`.
2. Crie o componente raiz (`MeuProjeto.jsx`) e o CSS dele, com tudo aninhado em uma classe raiz (`.meu-projeto { ... }`).
3. Importe o componente em `src/App.jsx` e adicione um item no array `projects`:

```jsx
const projects = [
    { id: "fun-facts", label: "Fun Facts", Component: FunFacts },
    { id: "travel-journal", label: "Travel Journal", Component: TravelJournal },
    { id: "meu-projeto", label: "Meu Projeto", Component: MeuProjeto },
]
```

O primeiro item do array é o que abre por padrão.

## Deploy

Todo push na branch `main` dispara o workflow `.github/workflows/deploy.yml`, que gera o build e publica a pasta `dist/` no GitHub Pages. Também dá para rodar o workflow manualmente pela aba Actions do repositório.

## Tecnologias

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [ESLint](https://eslint.org/)
