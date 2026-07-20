# Roamer — Documento-base do projeto

> Fonte principal da visão, do escopo, da direção técnica, das versões e dos critérios de aceite do Roamer. Este documento deve ser atualizado quando essas definições mudarem.

---

## 1. Visão do produto

Roamer é uma experiência 3D para navegador, ambientada em um escritório noturno inspirado nos anos 90. O usuário percorre o cômodo em primeira pessoa e, futuramente, usa o computador da mesa para navegar por um álbum público de fotografias.

O ambiente deve transmitir conforto, personalidade e nostalgia. A experiência não é um jogo tradicional: não haverá objetivos, pontuação, combate ou progressão. O escritório funciona como um espaço virtual contemplativo e como moldura para memórias fotográficas.

## 2. Objetivo principal

Construir, de forma incremental, uma aplicação web gratuita em que o usuário possa:

- abrir o Roamer por um link, sem instalar programas;
- explorar um escritório 3D em primeira pessoa usando teclado e mouse;
- observar um ambiente estilizado, levemente cartunesco e inspirado nos anos 90;
- aproximar-se do computador e entrar em um modo de uso focado no monitor;
- navegar por um álbum de 18 fotografias;
- ampliar uma fotografia ao clicar em sua miniatura;
- retornar com facilidade ao escritório.

## 3. Público e plataforma

### Público inicial

Projeto pessoal, destinado inicialmente ao proprietário e às pessoas com quem ele compartilhar o endereço.

### Plataforma inicial

- navegadores modernos em computadores desktop ou notebooks;
- teclado e mouse obrigatórios na primeira versão;
- publicação como site estático;
- funcionamento dependente de internet;
- prioridade para Windows com Chrome ou Edge, sem impedir outros sistemas compatíveis com WebGL.

Celulares, tablets, controles, realidade virtual e operação offline não fazem parte das versões V0 a V3.

## 4. Princípios do projeto

### 4.1. Desenvolvimento por versões utilizáveis

Cada versão deve:

- entregar uma capacidade claramente observável;
- manter o projeto executável e publicável;
- possuir critérios de aceite próprios;
- evitar antecipar funcionalidades de versões futuras;
- manter lint, verificação de tipos, testes e build funcionando.

### 4.2. Usabilidade simples

- acesso por link, sem instalação;
- controles conhecidos de jogos em primeira pessoa;
- instruções curtas na tela;
- entrada e saída claras do modo computador;
- carregamento com indicação visual e mensagens compreensíveis;
- nenhuma configuração técnica exigida do visitante.

### 4.3. Manutenção simples e gratuita

- aplicação inteiramente estática;
- ausência de servidor próprio, banco de dados e autenticação nas versões iniciais;
- GitHub como repositório e origem dos arquivos;
- GitHub Pages como hospedagem inicial;
- dependências maduras e em quantidade reduzida;
- nenhuma telemetria, serviço pago ou infraestrutura desnecessária.

### 4.4. Visual antes de complexidade funcional

O escopo até a V2 concentra-se na navegação e na identidade visual do cômodo. A única funcionalidade interativa de conteúdo prevista para a V3 é o álbum no computador.

## 5. Experiência principal

### 5.1. Entrada no ambiente

1. O usuário abre o endereço do Roamer.
2. Uma tela inicial informa os controles e aguarda uma ação consciente para iniciar.
3. O escritório 3D é carregado.
4. O usuário clica na cena para capturar o mouse.
5. O usuário caminha e olha ao redor.

### 5.2. Uso do computador na V3

1. Mesmo à distância, o monitor já mostra a grade do álbum, e não uma tela desligada.
2. O usuário se aproxima da mesa e direciona a câmera ao computador.
3. Uma indicação discreta informa que `E` usa o computador.
4. Ao pressionar `E`, o movimento é suspenso e a câmera se aproxima suavemente do monitor.
5. O cursor é liberado para permitir cliques.
6. O usuário troca de página ou clica em uma miniatura.
7. A fotografia selecionada é ampliada dentro da experiência do computador.
8. `Esc` fecha primeiro a fotografia ampliada e, em seguida, sai do computador e devolve o controle ao ambiente.

### 5.3. Controles iniciais

| Ação | Controle |
|---|---|
| Mover para frente | `W` |
| Mover para trás | `S` |
| Mover para a esquerda | `A` |
| Mover para a direita | `D` |
| Olhar ao redor | Mouse |
| Usar o computador | `E` |
| Capturar o mouse | Clique na cena |
| Liberar o mouse ou voltar | `Esc` |

Os controles não serão configuráveis até a V3.

## 6. O escritório

### 6.1. Planta inicial

Até a V3 haverá somente um cômodo navegável, com dimensões suficientes para circulação confortável. A composição deverá conter:

- uma mesa com computador;
- uma cadeira de escritório;
- um sofá confortável;
- um rack diante do sofá;
- uma televisão sobre ou integrada ao rack;
- estantes com livros;
- posters nas paredes;
- luminárias ou abajures;
- uma janela com vista noturna inspirada em Nova York;
- silhuetas de prédios com influência art déco.

A televisão, os livros, as estantes e os posters serão somente elementos cenográficos até a V3. Nenhum deles terá interface própria.

### 6.2. Navegação e colisões

O usuário deve:

- caminhar em primeira pessoa;
- girar a câmera com o mouse;
- não atravessar paredes;
- não atravessar os principais volumes de mobiliário;
- permanecer dentro do cômodo;
- liberar o cursor com `Esc`;
- recuperar o controle clicando novamente na cena.

Não haverá pulo, corrida, agachamento, física dinâmica ou interação com objetos soltos nas versões iniciais.

## 7. Direção artística

### 7.1. Referências locais

- `referencias/quarto.webp`: referência de composição, aconchego, densidade de objetos e nostalgia dos anos 90.
- `referencias/Cores.jpg`: referência de paleta, contraste e iluminação noturna.

As imagens são referências internas de direção e não devem ser distribuídas como conteúdo final sem confirmação de licença ou autorização.

### 7.2. Linguagem visual

- 3D estilizado e levemente cartunesco;
- formas legíveis e proporções expressivas;
- visual detalhado, mas não fotorrealista;
- atmosfera aconchegante, pessoal e habitada;
- presença clara de objetos e design dos anos 90;
- posters e itens provisórios com arte original ou genérica;
- materiais finais produzidos especificamente para o Roamer.

### 7.3. Paleta e iluminação

A composição deve combinar:

- azuis profundos e violetas no ambiente noturno;
- luz externa azulada entrando pela janela;
- amarelo quente nos abajures e luminárias;
- coral, vermelho e laranja como acentos;
- verde escuro em elementos pontuais;
- contraste suficiente para manter móveis, caminhos e monitor legíveis.

A vista externa deve sugerir Nova York à noite por meio de volumes e fachadas art déco estilizadas, sem tentar reproduzir prédios reais com precisão.

### 7.4. Evolução visual

- V0 usa apenas cores sólidas e formas geométricas simples.
- V1 define materiais principais, iluminação e leitura dos móveis.
- V2 finaliza texturas, objetos secundários, decoração e acabamento.
- V3 preserva a arte finalizada e adiciona a experiência do computador.

## 8. Álbum de fotografias

### 8.1. Escopo da V3

- um único álbum;
- 18 fotografias públicas;
- três páginas;
- seis miniaturas por página;
- grade com duas colunas e três linhas;
- navegação entre páginas;
- ampliação por clique;
- fechamento da fotografia ampliada;
- ausência de títulos e legendas;
- data derivada do nome do arquivo;
- fotos visíveis no monitor mesmo antes da aproximação da câmera.

O padrão exato do nome dos arquivos e a ordem de exibição serão definidos antes do início da V3. A implementação deve gerar ou fornecer miniaturas otimizadas, evitando carregar as 18 imagens em resolução integral na grade.

### 8.2. Origem dos arquivos

Na V3, as fotografias serão arquivos estáticos versionados e publicados pelo GitHub. O navegador não deverá usar token, API privada do GitHub nem credenciais.

Como o site será público, todas as fotos implantadas também serão públicas. Antes da publicação, as imagens devem:

- ter autorização para exposição pública;
- excluir informações sensíveis;
- ter metadados EXIF removidos, especialmente localização e identificação do dispositivo;
- ser redimensionadas e comprimidas para a web;
- usar nomes de arquivo que não revelem dados pessoais além da data intencional.

### 8.3. Evolução posterior

Vários álbuns ficam reservados para a V4. O escopo, a organização e a interface dessa versão só serão definidos depois que a V3 estiver concluída e validada.

## 9. Roadmap

### V0 — Ambiente navegável

#### Objetivo

Entregar uma sala funcional em blocos simples e publicá-la gratuitamente.

#### Entregas

- fundação React, TypeScript estrito e Vite;
- cena Three.js por React Three Fiber;
- piso, teto e paredes provisórios;
- câmera em primeira pessoa;
- movimento por `W`, `A`, `S` e `D`;
- controle de câmera com o mouse;
- pointer lock com liberação por `Esc`;
- colisões com paredes e mobiliário principal;
- volumes geométricos provisórios para mesa, cadeira, sofá, rack, televisão, estantes e computador;
- iluminação provisória;
- layout responsivo ao tamanho da janela do navegador;
- build e publicação no GitHub Pages;
- lint, typecheck e testes básicos.

#### Critérios de aceite

- o endereço público abre sem instalação;
- a cena carrega sem erro fatal;
- o usuário consegue caminhar e olhar ao redor;
- paredes e móveis principais bloqueiam o movimento;
- `Esc` libera o cursor;
- a experiência pode ser reiniciada sem recarregar manualmente a página;
- o build de produção e a publicação funcionam.

### V1 — Materiais e iluminação principais

#### Objetivo

Transformar o graybox em um escritório visualmente reconhecível.

#### Entregas

- planta e escala consolidadas: cômodo retangular, com uma das paredes longas curva e composta quase inteiramente por janela;
- formas principais dos móveis;
- materiais principais de piso, paredes, teto e mobiliário;
- janela panorâmica curva e cidade noturna provisória;
- iluminação externa de néon pela janela;
- abajur e luminária de piso no lado oposto, com luz quente suficiente para a leitura de todo o escritório;
- paleta aplicada de forma coerente;
- colisões para todos os objetos sólidos do escritório, inclusive iluminação, cenografia e mobiliário secundário;
- primeira passagem de otimização visual.

#### Critérios de aceite

- todos os objetos essenciais são reconhecíveis;
- o ambiente corresponde às referências de atmosfera e paleta;
- a navegação da V0 permanece estável;
- a iluminação orienta a circulação e destaca o computador;
- não é possível atravessar nenhum objeto sólido dentro do escritório;
- a janela curva ocupa quase toda a parede longa e contribui para iluminar o ambiente;
- o abajur e a luminária de piso mantêm o ambiente legível em toda a área navegável;
- o desempenho continua adequado ao computador-alvo.

### V2 — Arte final do ambiente

#### Objetivo

Finalizar a aparência do cômodo antes de adicionar a função do álbum.

#### Entregas

- texturas e materiais finalizados;
- modelos finalizados dos móveis principais;
- estantes preenchidas com livros decorativos;
- posters provisórios originais ou genéricos;
- objetos secundários que reforcem a estética dos anos 90;
- cidade art déco estilizada final;
- iluminação, sombras e composição refinadas;
- otimização de modelos, texturas e carregamento;
- revisão completa de colisões.

#### Critérios de aceite

- não restam placeholders visuais não intencionais;
- o cômodo apresenta identidade visual consistente;
- a cena mantém boa legibilidade em áreas claras e escuras;
- navegação, colisões e pointer lock continuam funcionando;
- o carregamento e a taxa de quadros atendem às metas do projeto.

### V3 — Computador e álbum

#### Objetivo

Transformar o computador no primeiro e único objeto funcional do escritório.

#### Entregas

- detecção de proximidade e direção da câmera;
- indicação de interação com `E`;
- transição animada da câmera até o monitor;
- suspensão da movimentação durante o uso;
- cursor disponível na interface;
- álbum já visível na tela do computador em estado ocioso;
- 18 fotografias distribuídas em três páginas;
- grade de duas colunas por três linhas;
- controles de página;
- ampliação de fotografia por clique;
- retorno consistente por `Esc`;
- miniaturas e imagens otimizadas;
- estados de carregamento e erro.

#### Critérios de aceite

- o computador é o único objeto interativo;
- a câmera aproxima-se sem cortes bruscos ou atravessar geometria;
- as seis miniaturas de cada página permanecem legíveis;
- todas as 18 fotos podem ser acessadas;
- clicar em uma miniatura amplia a foto correta;
- `Esc` retorna da foto para a grade e da grade para o ambiente;
- nenhuma credencial ou informação privada é enviada ao navegador;
- falha em uma imagem não derruba o restante da experiência.

### V4 — Múltiplos álbuns

Reservada para definição após a conclusão da V3. Nenhuma arquitetura específica de múltiplos álbuns deve ser implementada antecipadamente.

## 10. Direção técnica

### 10.1. Stack inicial

- **React:** composição da aplicação e das interfaces.
- **TypeScript em modo estrito:** segurança de tipos e manutenção.
- **Vite:** desenvolvimento e build estático.
- **Three.js:** renderização WebGL.
- **React Three Fiber:** integração declarativa da cena 3D com React.
- **GitHub:** versionamento do código e dos arquivos públicos.
- **GitHub Pages:** hospedagem estática gratuita.
- **GitHub Actions:** validação e publicação automatizadas quando a implantação for configurada.

Electron deixa de fazer parte da arquitetura inicial. A aplicação web oferece menor atrito de uso e manutenção para um produto sempre online e não exige a distribuição de executáveis. Um empacotamento desktop só poderá ser reconsiderado em versão futura mediante necessidade concreta e nova decisão documentada.

### 10.2. Dependências

Antes de adicionar uma dependência, registrar:

- qual problema ela resolve;
- por que código interno simples não é suficiente;
- maturidade e manutenção do pacote;
- licença;
- impacto no bundle e no carregamento;
- alternativa considerada.

Bibliotecas de física, estado global, componentes visuais, pós-processamento e carregamento de assets não devem ser adicionadas antes de uma necessidade real.

## 11. Arquitetura inicial

### 11.1. Camadas

1. **Shell da aplicação**
   - tela inicial;
   - instruções;
   - estados de carregamento e erro;
   - coordenação entre modo exploração e modo computador.

2. **Cena 3D**
   - câmera;
   - iluminação;
   - ambiente;
   - mobiliário;
   - colisões;
   - renderização do monitor.

3. **Controle do jogador**
   - teclado;
   - mouse;
   - pointer lock;
   - velocidade;
   - limites e colisões;
   - ativação ou suspensão do movimento.

4. **Computador e álbum, a partir da V3**
   - detecção da interação;
   - transição da câmera;
   - paginação;
   - seleção e ampliação;
   - carregamento de miniaturas e fotos;
   - recuperação de falhas individuais.

5. **Assets estáticos**
   - modelos;
   - texturas;
   - imagens decorativas;
   - fotografias e miniaturas;
   - manifesto tipado do álbum.

### 11.2. Estado

O estado inicial deve permanecer local aos componentes ou em hooks pequenos. Uma biblioteca de estado global só deverá ser introduzida quando a coordenação entre exploração, computador e álbum demonstrar necessidade concreta.

### 11.3. Dados do álbum

O álbum deve ser descrito por um manifesto estático e tipado. O manifesto referencia arquivos conhecidos no build; não consulta diretórios do computador do visitante, não acessa APIs do GitHub em tempo de execução e não recebe conteúdo arbitrário.

## 12. Hospedagem, custo e privacidade

### 12.1. Decisão inicial

O Roamer será publicado no GitHub Pages a partir de um repositório público. Essa opção atende ao requisito de custo zero e minimiza manutenção, pois serve diretamente HTML, CSS, JavaScript e assets estáticos.

Limites do serviço devem ser acompanhados na documentação oficial do GitHub Pages. No momento da decisão, o site publicado possui limite recomendado de 1 GB e limite flexível de 100 GB de tráfego mensal:

- <https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits>

### 12.2. Limite de privacidade

O GitHub Pages não oferece privacidade para os arquivos entregues ao navegador nesta configuração gratuita. Código compilado, modelos, texturas e fotografias publicadas devem ser considerados acessíveis por qualquer pessoa que obtenha o endereço.

Para reduzir exposição sem aumentar a complexidade:

- divulgar o endereço apenas às pessoas desejadas não será tratado como controle de acesso;
- não publicar dados sensíveis;
- remover EXIF das fotografias;
- não incluir segredos no repositório ou no build;
- revisar todo novo asset antes da publicação;
- reconsiderar hospedagem com controle de acesso somente se privacidade real se tornar requisito obrigatório.

## 13. Segurança e privacidade no navegador

As antigas regras específicas do Electron são substituídas pelas seguintes regras equivalentes para a aplicação web:

- nenhum acesso ao sistema de arquivos do visitante;
- nenhum backend, banco de dados ou autenticação até a V3;
- nenhuma chave, token ou credencial incorporada ao código;
- nenhuma execução dinâmica de código;
- proibição de `eval` e construções equivalentes;
- política de segurança de conteúdo restritiva;
- nenhuma dependência carregada por script remoto em tempo de execução;
- navegação externa bloqueada ou tratada explicitamente;
- nenhum HTML arbitrário fornecido por dados;
- validação do manifesto e dos caminhos de assets durante o build;
- nenhuma telemetria, analytics, rastreamento ou coleta de dados;
- nenhuma comunicação com serviços de terceiros além da entrega estática do próprio site;
- dependências fixadas por lockfile e auditadas;
- mensagens de erro sem exposição de dados sensíveis.

## 14. Desempenho e qualidade

### Metas iniciais

- buscar 60 quadros por segundo em um computador intermediário recente;
- nunca depender de fotorrealismo para alcançar a direção artística;
- manter a cena utilizável a partir de 30 quadros por segundo;
- comprimir texturas e fotografias;
- limitar resolução e quantidade de materiais;
- carregar assets de forma progressiva quando necessário;
- evitar sombras dinâmicas ou pós-processamento caros sem benefício visível;
- oferecer mensagem compreensível quando WebGL não estiver disponível.

O computador-alvo exato e um orçamento formal de polígonos, texturas e tamanho do download deverão ser definidos durante a V1 a partir de medições reais da V0.

## 15. Estratégia de testes

Cada mudança deve executar, quando aplicável:

1. lint;
2. verificação de tipos;
3. testes unitários;
4. testes de integração;
5. build de produção;
6. teste manual em navegador;
7. verificação da versão publicada quando houver deploy.

### Testes mínimos contínuos

- aplicação inicializa sem erro fatal;
- rota do GitHub Pages funciona com seu caminho-base;
- cena e assets carregam;
- redimensionamento da janela não quebra a interface;
- teclado, mouse e pointer lock funcionam;
- `Esc` libera o cursor;
- colisões impedem travessia dos limites principais;
- ausência de telemetria e requisições inesperadas;
- build não contém credenciais;
- desempenho não apresenta regressão relevante.

Na V3 serão acrescentados testes de paginação, seleção de fotos, retorno por `Esc`, manifesto inválido e falha de carregamento de uma imagem.

## 16. Estrutura inicial sugerida

```text
roamer/
├── PROJECT.md
├── README.md
├── AGENTS.md
├── package.json
├── referencias/
├── docs/
├── public/
│   └── assets/
└── src/
    ├── app/
    ├── scene/
    ├── controls/
    ├── computer/
    ├── album/
    ├── styles/
    └── types/
```

A estrutura é apenas uma direção. Pastas de versões futuras e pastas vazias não devem ser criadas antecipadamente.

## 17. Fora do escopo até a V3

- Electron ou outro empacotamento desktop;
- funcionamento offline;
- suporte móvel;
- múltiplos cômodos;
- múltiplos álbuns;
- upload de fotos pelo navegador;
- conteúdo privado ou autenticado;
- Google Drive;
- banco de dados;
- servidor próprio;
- contas de usuário;
- telemetria;
- serviços pagos;
- integração com Obsidian;
- leitura de Markdown ou PDF;
- reprodução de YouTube;
- interação funcional com televisão, livros, estantes ou posters;
- edição do escritório;
- multiplayer;
- realidade virtual;
- inteligência artificial integrada;
- inventário, missões, combate ou NPCs;
- física dinâmica avançada;
- estética fotorrealista.

## 18. Padrões permanentes de implementação

- usar TypeScript em modo estrito;
- não usar `any` sem justificativa registrada;
- manter componentes e módulos pequenos;
- separar apresentação, controle e regras da aplicação;
- evitar abstrações prematuras;
- tratar erros de forma explícita;
- não ocultar falhas para fazer verificações passarem;
- não adicionar telemetria ou serviços pagos;
- não executar comandos destrutivos;
- não alterar arquivos fora do repositório;
- não fazer commits automaticamente;
- não implementar versões futuras sem autorização;
- atualizar documentação quando o comportamento real mudar;
- manter a aplicação executável ao final de cada tarefa;
- usar placeholders simples até a fase visual correspondente;
- preservar os arquivos de referência originais.

## 19. Decisões registradas

| ID | Decisão | Motivo | Status |
|---|---|---|---|
| D-001 | O produto se chama Roamer. | Nome definido pelo proprietário. | Aprovada |
| D-002 | O produto será uma aplicação web estática. | Melhor usabilidade e menor manutenção para uma experiência sempre online. | Aprovada |
| D-003 | A publicação inicial usará GitHub Pages. | Hospedagem gratuita e compatível com o build estático. | Aprovada |
| D-004 | Electron não fará parte das versões V0 a V3. | Evita instalação, atualização e distribuição de executáveis sem necessidade atual. | Aprovada |
| D-005 | React, TypeScript estrito, Vite, Three.js e React Three Fiber formam a stack inicial. | Atendem à interface, ao build e à cena 3D com arquitetura conhecida. | Aprovada |
| D-006 | A experiência inicial será somente para teclado e mouse em computadores. | Reduz escopo e corresponde ao modo de navegação desejado. | Aprovada |
| D-007 | O escritório terá um único cômodo até a V3. | Mantém foco na qualidade do ambiente e do computador. | Aprovada |
| D-008 | Somente o computador será interativo na V3. | Televisão, livros e posters são cenografia no escopo atual. | Aprovada |
| D-009 | O álbum inicial terá 18 fotos, três páginas e seis fotos por página em grade 2 × 3. | Formato definido pelo proprietário. | Aprovada |
| D-010 | As fotos da V3 serão públicas e servidas como assets estáticos. | Evita autenticação, APIs e serviços pagos. | Aprovada com restrição de privacidade |
| D-011 | Múltiplos álbuns ficam reservados para uma V4 ainda não definida. | Evita antecipar requisitos antes da validação da V3. | Aprovada |
| D-012 | A arte será estilizada, cartunesca, noturna e inspirada nos anos 90. | Direção derivada das referências fornecidas. | Aprovada |
| D-013 | A planta final será retangular; uma parede longa, curva e quase integralmente envidraçada definirá a janela principal. | Consolida a forma do cômodo e a entrada de luz externa para a V1. | Aprovada |
| D-014 | Todo objeto sólido do escritório terá colisão até o fim da V1. | Impede atravessamento de luminárias, cenografia e mobiliário além dos volumes principais da V0. | Aprovada |

## 20. Pontos em aberto

Estes pontos não impedem a V0:

- dimensões finais do cômodo;
- posição exata de cada móvel;
- velocidade e sensibilidade padrão;
- computador mínimo de referência;
- orçamento final de download, polígonos e texturas;
- ferramenta de modelagem e fluxo de exportação dos assets da V1/V2;
- técnica visual da cidade externa;
- conteúdo definitivo dos posters e livros;
- padrão do nome dos arquivos de foto;
- ordem cronológica crescente ou decrescente no álbum;
- formato e resolução finais das fotos e miniaturas;
- escopo completo da V4;
- eventual necessidade futura de acesso privado.

Quando uma dessas decisões se tornar necessária, deve-se escolher a alternativa mais simples compatível com a visão e registrar a decisão antes da implementação.

## 21. Indicadores de sucesso da V3

A V3 será considerada concluída quando:

- o Roamer estiver acessível gratuitamente por um endereço web;
- o usuário conseguir entrar, caminhar, olhar e colidir com o ambiente;
- o cômodo possuir a direção artística finalizada da V2;
- o escritório comunicar claramente a estética noturna dos anos 90;
- o computador exibir o álbum mesmo antes da interação;
- a câmera se aproximar do monitor ao usar o computador;
- as 18 fotografias estiverem acessíveis em três páginas de seis;
- clicar em uma miniatura ampliar a foto correta;
- `Esc` conduzir o usuário de volta de maneira previsível;
- televisão, estantes, livros e posters permanecerem cenográficos;
- nenhuma foto sensível ou com EXIF indevido for publicada;
- lint, typecheck, testes e build passarem;
- a versão publicada corresponder ao estado documentado.

## 22. Estado atual e próxima tarefa

**Estado:** V0 aceita pelo proprietário; primeiro commit local autorizado. Publicação permanece pendente de autorização para push e da ativação do GitHub Pages.

**Versão em foco:** V1 — Materiais e iluminação principais.

**Próxima tarefa recomendada:** elaborar o plano de implementação da V1 com a nova planta retangular, janela curva panorâmica, iluminação complementar e cobertura integral de colisões; publicar a V0 somente após autorização explícita para push.

## 23. Regra de atualização

Atualizar este documento quando houver mudança em:

- visão ou público;
- plataforma ou hospedagem;
- stack;
- segurança e privacidade;
- escopo de uma versão;
- direção artística;
- experiência do álbum;
- critérios de aceite;
- decisões aprovadas.

Detalhes internos que não alterem o comportamento esperado devem ser registrados na documentação técnica futura, sem expandir este documento desnecessariamente.
