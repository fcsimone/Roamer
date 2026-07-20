# Roamer

Roamer é uma experiência web 3D em primeira pessoa ambientada em um escritório noturno inspirado nos anos 90. A V0 entrega o graybox navegável: sala, mobiliário essencial, controles de teclado e mouse e colisões.

## Requisitos

- Node.js 22 ou superior (Node.js 24 LTS recomendado)
- npm 11 ou superior
- Chrome ou Edge recente com WebGL 2 e aceleração gráfica

## Desenvolvimento

```powershell
npm install
npm run dev
```

Abra `http://127.0.0.1:5173`. Clique em **Entrar no escritório** e depois na cena para capturar o mouse.

| Ação | Controle |
|---|---|
| Caminhar | `W`, `A`, `S`, `D` |
| Olhar | Mouse |
| Liberar cursor | `Esc` |
| Reiniciar | Botão **Recomeçar** |

## Qualidade e build

```powershell
npm run check
npm run preview
```

`npm run check` executa lint, verificação estrita de tipos, testes e build de produção. O resultado estático fica em `dist/`.

## Publicação

O workflow `.github/workflows/deploy-pages.yml` valida e publica `dist/` no GitHub Pages quando há um push para `main`. Antes do primeiro deploy, configure **Settings → Pages → Source** como **GitHub Actions**.

As referências visuais locais em `referencias/` são ignoradas pelo Git e não fazem parte do produto. Não adicione fotografias, credenciais ou assets sem direitos de redistribuição.

## Licença

Este projeto não possui licença de código. Nenhuma permissão de cópia, modificação ou redistribuição é concedida.
