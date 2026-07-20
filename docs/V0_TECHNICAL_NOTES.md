# V0 — auditoria e decisões técnicas

## Auditoria da fundação recebida

O repositório local não possuía commits nem arquivos rastreados. O repositório remoto `fcsimone/Roamer` estava público e vazio. Os documentos `PROJECT.md` e `docs/V0_START_GUIDE.md` foram preservados.

Foram removidos por serem exclusivamente ligados à arquitetura Electron abandonada:

- `tsconfig.electron.json`;
- `tsconfig.renderer.json`, substituído pelo `tsconfig.json` único da aplicação web;
- campo `main` e scripts `dev:electron` e `start` do `package.json`;
- dependência conceitual de `pnpm`, `concurrently`, `wait-on` e `cross-env` nos scripts;
- referências a `dist-electron` na configuração ativa.

A pasta `Nova pasta` não existia em `C:\GPTop\Pessoal\Roamer` no início da auditoria, conforme informado pelo proprietário. A pasta `referencias/` foi preservada localmente e adicionada ao `.gitignore`.

## Planta provisória

- sala: 13 × 10 m, altura de 3,4 m;
- jogador: raio de 0,28 m, câmera a 1,65 m, FOV de 58° e velocidade de 3,2 m/s;
- mesa e computador na parede do fundo;
- sofá voltado para rack e televisão;
- estante na parede lateral;
- janela e cidade noturna representadas por formas sólidas e sinal de néon laranja provisório, inspirado apenas pela referência local.

Essas medidas são parâmetros centralizados em `src/scene/layout.ts` e podem mudar na V1.

## Colisões e controles

As colisões usam limites retangulares 2D (AABB) expandidos pelo raio do jogador. Os eixos são resolvidos separadamente para permitir deslizamento junto aos obstáculos. Não há gravidade, pulo, corrida ou física dinâmica.

A API nativa de pointer lock controla a captura do cursor, e os eventos de mouse atualizam diretamente a câmera do Three.js. Isso evita uma dependência adicional e mantém a sincronização de estado explícita.

## Dependências da V0

| Pacote | Finalidade | Motivo |
|---|---|---|
| React / React DOM | shell e interface | stack aprovada no projeto |
| Three.js | renderização WebGL e pointer lock | stack aprovada; biblioteca madura com licença MIT |
| React Three Fiber | composição declarativa da cena | stack aprovada; integração React/Three.js |
| Vite | servidor e build estático | stack aprovada; saída compatível com Pages |
| Vitest / Testing Library | testes unitários e de interface | integração direta com Vite e testes centrados em comportamento |
| ESLint / typescript-eslint | lint tipado | aplicação dos padrões estritos do projeto |

Não foram adicionadas bibliotecas de física, estado global, UI, pós-processamento ou telemetria. As versões exatas instaladas ficam registradas em `package-lock.json`.

## Limites da validação

O workflow de publicação é validável localmente até a geração de `dist/`. O primeiro endereço público só poderá ser confirmado depois de um commit e push autorizados para `main` e da ativação do GitHub Pages no repositório.

## Validação executada

- `npm run lint`: aprovado;
- `npm run typecheck`: aprovado em TypeScript estrito;
- `npm run test`: 2 arquivos e 6 testes aprovados;
- `npm run build`: aprovado com assets relativos compatíveis com GitHub Pages;
- preview de produção: tela inicial, entrada, cena WebGL e reinício sem reload verificados;
- console do navegador: nenhum erro;
- janela 800 × 600: sem overflow horizontal, conteúdo e ação principal visíveis.

O navegador automatizado confirmou que o canvas solicita pointer lock, mas não reproduziu a entrega normal de `Esc` e dos eventos de lock do Chrome/Edge. Por isso, o aceite final de mouse, `Esc`, caminhada e sensação das colisões deve ser feito no computador-alvo antes do primeiro commit.
