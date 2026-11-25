# Portfólio de Vitória Brayner

Portfólio pessoal em português, com páginas de apresentação, projetos e trajetória. O site usa React, Vite e React Router.

## Executar localmente

A partir da pasta `portifolio`, com Node.js 20.19+ ou 22.12+:

```bash
npm ci
npm run dev
```

Para gerar os arquivos de produção em `dist/`, execute `npm run build`. Em uma hospedagem estática, configure o servidor para servir `index.html` nas rotas da aplicação, incluindo `/projetos` e `/sobre`.

## Atualizar o conteúdo

- Os projetos e seus repositórios ficam em `src/pages/projetos/project-grid.jsx`.
- Os links de contato ficam em `src/contents/links.js`.
