# Guia de preparação para iniciar a V0

Este guia reúne tudo o que o proprietário do Roamer precisa preparar **antes de pedir a implementação da V0**. Ele é voltado para Windows e considera o estado real do repositório em 20 de julho de 2026.

A V0 só começa depois da checklist final deste documento estar concluída. Não é necessário escrever código, produzir modelos 3D ou separar fotografias nesta preparação.

## 1. Resultado esperado desta preparação

Ao terminar este guia, você deverá ter:

- uma conta GitHub protegida;
- um repositório público vazio ou preparado para receber o Roamer;
- uma cópia de trabalho fora do OneDrive, preferencialmente;
- Node.js 24 LTS, npm, Git e Visual Studio Code funcionando;
- um navegador com WebGL e aceleração de hardware;
- as referências visuais preservadas localmente e excluídas da publicação caso você não tenha licença para distribuí-las;
- nenhuma foto pessoal adicionada ao projeto;
- uma decisão consciente sobre a licença do código;
- o repositório pronto para uma auditoria técnica antes do primeiro commit.

## 2. Estado atual que precisa ser considerado

O repositório ainda não representa a nova arquitetura web por completo:

- o Git já foi inicializado, mas não há commits;
- a branch atual se chama `master`, enquanto o projeto deverá usar `main`;
- `README.md`, `AGENTS.md` e os documentos técnicos ainda não existem;
- existem arquivos de configuração parciais da tentativa anterior com Electron;
- esses arquivos ainda não foram auditados, instalados ou validados;
- Node.js e npm não foram encontrados no `PATH` do Windows durante a última inspeção;
- a pasta atual está dentro do OneDrive;
- `referencias/quarto.webp` e `referencias/Cores.jpg` podem não ter licença para redistribuição;
- há uma pasta chamada `Nova pasta` que não deve ser apagada ou publicada antes de ser identificada.

Não faça commit nem publique o conteúdo atual antes da auditoria da primeira tarefa da V0.

## 3. O que não é necessário preparar agora

Não instale ou configure nesta etapa:

- Electron;
- Blender ou outra ferramenta de modelagem 3D;
- editor profissional de imagens;
- biblioteca de física;
- banco de dados;
- servidor;
- domínio personalizado;
- Google Drive;
- serviço de autenticação;
- Git LFS;
- fotografias do álbum;
- texturas finais;
- serviços pagos.

Tudo da V0 será construído com geometria simples e cores sólidas.

## 4. Etapa 1 — Preparar e proteger a conta GitHub

### 4.1. Criar ou acessar a conta

1. Acesse <https://github.com/>.
2. Crie uma conta gratuita ou entre em uma conta existente.
3. Confirme o endereço de e-mail solicitado pelo GitHub.
4. Guarde a senha em um gerenciador de senhas.

### 4.2. Ativar autenticação em dois fatores

1. No GitHub, abra sua foto de perfil.
2. Entre em **Settings**.
3. Abra **Password and authentication**.
4. Ative a autenticação em dois fatores.
5. Salve os códigos de recuperação fora do repositório.

Nunca coloque senha, token, código de recuperação ou chave de API em uma pasta do Roamer.

### 4.3. Proteger o e-mail dos commits

Como o repositório será público:

1. Abra **Settings > Emails** no GitHub.
2. Ative a opção para manter seu endereço de e-mail privado.
3. Ative o bloqueio de pushes que exponham seu e-mail pessoal, se disponível.
4. Anote o endereço `noreply` mostrado pelo GitHub; ele poderá ser usado na configuração local do Git.

## 5. Etapa 2 — Decidir a licença do código

Um repositório público deixa o código visível, mas isso não concede automaticamente permissão para terceiros reutilizá-lo.

Escolha uma destas opções antes do primeiro commit:

### Opção recomendada para manter controle

Não adicionar uma licença inicialmente. O código continuará visível, mas permanecerá com todos os direitos reservados por padrão. Essa opção combina melhor com o pedido de máxima privacidade e controle.

### Opção para permitir reutilização

Adicionar futuramente uma licença permissiva, como MIT, somente se você quiser autorizar cópia, modificação e redistribuição do código.

A licença do código não dá direito de uso sobre fotografias, posters, referências visuais ou outros assets. Esses conteúdos devem ter regras próprias.

## 6. Etapa 3 — Trabalhar fora do OneDrive

### Por que isso é recomendado

Projetos JavaScript criam milhares de arquivos em `node_modules`. A sincronização do OneDrive pode:

- deixar instalações e edições muito lentas;
- bloquear arquivos temporariamente;
- duplicar arquivos por conflito;
- interferir no servidor de desenvolvimento;
- consumir armazenamento e tráfego desnecessários.

Esse comportamento já foi observado durante a preparação deste repositório.

### Como mover com segurança

1. Feche o Visual Studio Code, terminais e tarefas do Codex que estejam usando a pasta.
2. No Explorador de Arquivos, crie a pasta `C:\Projetos`, caso ela ainda não exista.
3. **Copie**, sem apagar a origem, a pasta atual `Roamer` para `C:\Projetos\Roamer`.
4. Abra a cópia e confirme que ela contém:
   - `PROJECT.md`;
   - a pasta `referencias`;
   - os arquivos de configuração existentes;
   - a pasta oculta `.git`.
5. Abra um terminal dentro da cópia e execute:

```powershell
git status
```

6. Confirme que o resultado ainda informa que não há commits e lista os arquivos não rastreados.
7. Reabra `C:\Projetos\Roamer` no Codex e no Visual Studio Code.
8. Mantenha a cópia antiga intacta até a nova localização ter sido validada e publicada.

Se optar por continuar no OneDrive, entenda que instalações e servidores podem ficar mais lentos. Nunca permita que `node_modules`, `dist` ou relatórios de cobertura sejam versionados no Git.

## 7. Etapa 4 — Instalar as ferramentas essenciais

Use apenas os instaladores oficiais.

### 7.1. Instalar Node.js 24 LTS

O projeto deve usar uma versão LTS, e não a linha `Current`. Em julho de 2026, a versão recomendada para o Roamer é **Node.js 24 LTS**.

1. Acesse <https://nodejs.org/en/download>.
2. Escolha Node.js 24 LTS para Windows x64, salvo se seu computador for ARM64.
3. Use o instalador oficial `.msi`.
4. Mantenha a instalação do npm e a inclusão no `PATH` habilitadas.
5. Conclua a instalação.
6. Feche e reabra o PowerShell ou o Visual Studio Code.

A página oficial de versões explica por que projetos de produção devem usar versões LTS: <https://nodejs.org/en/about/previous-releases>.

### 7.2. Verificar Node.js e npm

Execute em um PowerShell novo:

```powershell
node --version
npm --version
```

Resultado esperado:

- `node --version` começa com `v24.`;
- `npm --version` mostra um número de versão, sem mensagem de comando desconhecido.

Se `node` não for reconhecido, reinicie o Windows. Se ainda falhar, reinstale o Node.js marcando a opção de adicionar ao `PATH`.

### 7.3. Instalar ou atualizar Git

1. Acesse <https://git-scm.com/install/windows>.
2. Baixe o instalador oficial para a arquitetura do seu Windows.
3. Durante a instalação, mantenha as opções padrão.
4. Feche e reabra o PowerShell.
5. Execute:

```powershell
git --version
```

Qualquer versão atual mantida deve responder sem erro.

### 7.4. Instalar Visual Studio Code

1. Acesse <https://code.visualstudio.com/docs/setup/windows>.
2. Baixe **User Setup**, recomendado para a maioria dos usuários de Windows.
3. Durante a instalação, permita adicionar o comando `code` ao `PATH`.
4. Abra um PowerShell novo.
5. Entre na pasta de trabalho do Roamer e execute:

```powershell
code .
```

Não é necessário instalar extensões para começar. Evite pacotes de extensões desconhecidos. O suporte nativo de TypeScript, Git e formatação do VS Code já é suficiente para a preparação.

## 8. Etapa 5 — Verificar navegador e WebGL

Use uma versão atual do Microsoft Edge ou Google Chrome.

### Microsoft Edge

1. Abra `edge://settings/system`.
2. Confirme que a aceleração gráfica está habilitada.
3. Reinicie o navegador se alterar a opção.
4. Abra `edge://gpu`.
5. Procure por WebGL e confirme que não está desabilitado.

### Google Chrome

1. Abra `chrome://settings/system`.
2. Confirme que a aceleração gráfica está habilitada.
3. Reinicie o navegador se alterar a opção.
4. Abra `chrome://gpu`.
5. Procure por WebGL e confirme que não está desabilitado.

Não altere flags experimentais do navegador. Se WebGL estiver bloqueado, atualize primeiro o navegador e o driver de vídeo pelo Windows Update.

## 9. Etapa 6 — Preparar o repositório público no GitHub

### 9.1. Criar o repositório remoto

1. No GitHub, clique em **New repository**.
2. Use o nome `roamer`.
3. Adicione uma descrição curta, por exemplo: `Escritório virtual 3D para navegar por memórias fotográficas.`
4. Selecione **Public**. O GitHub Pages gratuito exige repositório público no plano GitHub Free.
5. Não marque criação automática de `README`, `.gitignore` ou licença, pois já existe um repositório local.
6. Clique em **Create repository**.
7. Copie a URL HTTPS mostrada pelo GitHub.

### 9.2. Não enviar os arquivos ainda

Não execute `git add`, `git commit` ou `git push` neste momento. Antes do primeiro envio, a tarefa inicial da V0 deverá:

- remover a configuração antiga de Electron;
- escolher npm como gerenciador padrão e gerar um único lockfile;
- corrigir scripts e TypeScript;
- completar `.gitignore`;
- excluir referências sem licença do versionamento;
- identificar a pasta `Nova pasta`;
- criar a documentação mínima;
- instalar e auditar dependências;
- fazer lint, typecheck, testes e build.

### 9.3. Conectar o remoto depois da auditoria

Após a primeira tarefa confirmar que o conteúdo é seguro para publicação, use a URL copiada:

```powershell
git remote add origin https://github.com/SEU_USUARIO/roamer.git
git branch -M main
git remote -v
```

Substitua `SEU_USUARIO` pelo seu nome de usuário. Se `origin` já existir, não repita o primeiro comando; peça ao Codex para conferir o endereço.

O primeiro commit e o primeiro `push` devem ocorrer somente com sua autorização explícita. O Codex não deverá publicar automaticamente.

## 10. Etapa 7 — Proteger as referências visuais

As referências atuais devem orientar o trabalho, mas não necessariamente podem ser redistribuídas.

Antes do primeiro commit:

1. Confirme se você criou as imagens ou possui autorização de distribuição.
2. Se não possuir essa autorização, mantenha os arquivos somente no computador.
3. Peça para adicionar `referencias/` ao `.gitignore` antes do primeiro `git add`.
4. Preserve no `PROJECT.md` apenas a descrição da direção visual.
5. Não use partes recortadas das referências como texturas do produto.
6. Produza ou adquira futuramente assets com licença compatível e custo zero.

Também identifique a imagem em `Nova pasta`. Até saber sua origem e finalidade, ela deve permanecer local, não deve ser apagada e não deve ser enviada ao GitHub.

## 11. Etapa 8 — Configurar a identidade local do Git

Faça esta configuração dentro da pasta do Roamer. Usar configuração local evita alterar outros projetos:

```powershell
git config user.name "SEU NOME OU APELIDO"
git config user.email "SEU_EMAIL_NOREPLY_DO_GITHUB"
git config --local --list
```

Use o endereço `noreply` fornecido nas configurações de e-mail do GitHub. Não escreva credenciais em arquivos do projeto.

## 12. Etapa 9 — O que separar para a V0

Prepare apenas decisões simples, sem criar assets finais:

- confirme que o cômodo continuará sendo único;
- mantenha as duas referências disponíveis localmente;
- escolha se a porta será visível ou ficará fora do enquadramento;
- indique, se desejar, qual parede deve receber a janela;
- indique a posição preferida da mesa em relação à janela;
- informe um computador típico no qual pretende usar o Roamer, caso saiba o modelo de processador, memória e placa de vídeo.

Se você não quiser decidir a planta agora, a V0 poderá usar uma composição provisória e documentada. Dimensões, posições e cores sólidas podem mudar na V1.

Não separe ainda as 18 fotografias. Elas só entram na V3 e não devem circular em um repositório público antes da revisão de privacidade.

## 13. Etapa 10 — GitHub Pages: o que fazer agora e depois

### Antes do desenvolvimento

Crie apenas o repositório público. Não configure uma publicação de pasta manual e não envie um diretório `dist` ao Git.

### Ao finalizar a V0

A implementação deverá criar um workflow do GitHub Actions que:

1. instala dependências de forma reproduzível;
2. executa lint, typecheck e testes;
3. gera o build Vite;
4. envia somente o build como artifact do Pages;
5. publica após sucesso das verificações.

Depois do primeiro push validado:

1. abra **Settings > Pages** no repositório;
2. em **Build and deployment**, escolha **GitHub Actions**;
3. execute ou aguarde o workflow criado na V0;
4. abra o endereço informado pelo job de deploy;
5. teste a cena no endereço público.

O fluxo oficial para sites com etapa de build está descrito em <https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site>.

## 14. Checklist obrigatória antes de iniciar a V0

Marque cada item:

- [ ] Tenho acesso a uma conta GitHub gratuita.
- [ ] Ativei autenticação em dois fatores.
- [ ] Protegi meu e-mail público de commits.
- [ ] Decidi não adicionar licença agora ou escolhi conscientemente uma licença.
- [ ] Criei o repositório público `roamer`, mas ainda não enviei os arquivos.
- [ ] Estou trabalhando fora do OneDrive ou aceitei conscientemente os riscos.
- [ ] Instalei Node.js 24 LTS.
- [ ] `node --version` começa com `v24.`.
- [ ] `npm --version` funciona.
- [ ] `git --version` funciona.
- [ ] Instalei e consigo abrir o Visual Studio Code.
- [ ] Edge ou Chrome está atualizado e com WebGL habilitado.
- [ ] Não adicionei fotografias pessoais.
- [ ] Sei que o site e seus assets serão públicos.
- [ ] As referências sem licença continuarão fora do Git.
- [ ] A pasta `Nova pasta` será revisada antes do primeiro commit.
- [ ] Não fiz commit nem push da configuração parcial antiga.
- [ ] Estou pronto para autorizar uma auditoria e implementação da V0.

## 15. Informações para enviar junto ao pedido da V0

Ao iniciar a próxima tarefa, informe:

- o caminho da nova pasta, caso tenha saído do OneDrive;
- seu nome de usuário no GitHub;
- a URL do repositório remoto;
- se escolheu manter todos os direitos reservados ou adicionar uma licença;
- se as referências devem permanecer ignoradas pelo Git;
- o que existe em `Nova pasta` e se deve ser preservado;
- qualquer preferência de posição da mesa e da janela;
- o hardware do computador-alvo, se souber.

## 16. Pedido recomendado para iniciar o desenvolvimento

Depois de concluir a checklist, você pode enviar:

> Inicie a implementação da V0 descrita no `PROJECT.md`. Antes de programar, audite os arquivos parciais existentes, preserve todo conteúdo do usuário, remova somente a configuração obsoleta que for comprovadamente relacionada ao Electron e registre o que foi removido. Use npm, React, TypeScript estrito, Vite, Three.js e React Three Fiber. Implemente o graybox navegável, colisões, controles, testes, build e workflow do GitHub Pages. Não faça commit nem push sem minha autorização. Ao final, mostre os resultados de lint, typecheck, testes, build e teste manual.

## 17. Critério de prontidão

A preparação está concluída quando todos os itens aplicáveis da checklist estiverem marcados e você conseguir executar, em um PowerShell novo:

```powershell
node --version
npm --version
git --version
git status
```

Os três primeiros comandos devem mostrar versões válidas. `git status` deve apontar para o repositório Roamer correto e não deve apresentar erros. A partir daí, a auditoria e a implementação técnica da V0 podem começar.
