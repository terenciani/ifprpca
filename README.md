# IFPCA — Protótipo Interativo para Registro e Acompanhamento de Itens do PCA

Protótipo interativo de média fidelidade desenvolvido em HTML, CSS e JavaScript para apoiar a validação de fluxos relacionados ao registro, acompanhamento e consolidação local de itens do Plano Anual de Contratações (PCA).

O protótipo tem caráter exploratório e foi construído para apoiar testes de usabilidade, permitindo observar se os usuários compreendem o fluxo de cadastro de itens, localizam informações de acompanhamento e entendem decisões de consolidação sem depender de planilhas paralelas ou contatos informais.

## Escopo

O sistema proposto apoia a etapa local do planejamento anual de contratações, especialmente o registro e o acompanhamento de itens ou serviços solicitados por demandantes vinculados a cursos, setores ou coordenações.

Nesta versão, o protótipo contempla:

- registro simplificado e progressivo de itens do PCA;
- preenchimento inicial a partir do item ou serviço solicitado;
- sugestão de itens cadastrados anteriormente por meio de histórico simulado;
- preenchimento automático de descrição, unidade, códigos e grupo quando o item é selecionado no histórico;
- identificação automática do interessado e do e-mail a partir de um perfil autenticado simulado;
- registro da necessidade e da justificativa após a definição do item;
- cálculo automático do valor total estimado;
- salvamento de itens no `localStorage` do navegador;
- salvamento e carregamento de rascunho;
- painel de acompanhamento dos itens cadastrados;
- visualização de situação, responsável, próximo passo e histórico do item;
- painel de consolidação local;
- registro de decisão de consolidar ou não consolidar itens semelhantes;
- identificação visual das oito áreas prioritárias para prototipagem.

Ficam fora do escopo desta versão:

- autenticação real de usuários;
- integração com sistemas oficiais;
- importação ou exportação de planilhas;
- envio real de dados para banco de dados;
- workflow institucional completo de compras;
- controle orçamentário real;
- permissões por perfil;
- anexos reais;
- comunicação automática por e-mail;
- lançamento oficial no PGC ou em sistemas administrativos.

## Objetivo do Protótipo

Validar se o fluxo proposto permite que o usuário registre um item do PCA de forma mais clara, progressiva e orientada, reduzindo a dependência de planilhas extensas e controles paralelos.

## Hipótese Principal

Se o cadastro começar pelo item, com apoio de histórico e preenchimento progressivo dos demais campos, então o usuário conseguirá registrar solicitações com menor esforço inicial, preservando a necessidade original e facilitando a consolidação local.

## Usuário Prioritário

Demandantes e responsáveis pelo acompanhamento de compras, especialmente pessoas vinculadas a coordenações de curso, setores administrativos ou áreas que registram demandas para o planejamento anual de contratações.

## Fluxo Principal

1. O usuário acessa o painel de acompanhamento dos itens.
2. O usuário inicia o registro de um novo item.
3. O cadastro começa pela identificação do item ou serviço.
4. O usuário pode buscar um item no histórico local.
5. Ao selecionar um item conhecido, o protótipo preenche dados como descrição, unidade, códigos e grupo de vinculação.
6. O usuário informa quantidade, valor estimado, prioridade, data desejada e vínculo com outros itens.
7. No terceiro passo, o usuário registra a justificativa e a necessidade de aquisição ou contratação.
8. Nome e e-mail do interessado são recuperados automaticamente do perfil autenticado simulado.
9. O usuário revisa os dados principais.
10. Ao confirmar o envio, o item é salvo no `localStorage` e passa a aparecer no painel de acompanhamento.
11. O item pode ser acompanhado pelo painel, com situação, responsável, próximo passo e histórico.
12. Na consolidação local, o responsável pode analisar itens semelhantes e registrar decisão de consolidar ou não consolidar.

## Oito Áreas Prioritárias para Prototipagem

O protótipo destaca visualmente, por meio de balões informativos, as oito áreas prioritárias definidas a partir do estágio de ideação:

1. **Painel de acompanhamento da solicitação**: painel de itens, situação, responsável, próximo passo e detalhes.
2. **Registro simplificado e progressivo**: formulário dividido em etapas.
3. **Orientação durante a formalização**: mensagens de apoio em cada etapa.
4. **Interface acessível por padrão**: rótulos explícitos, contraste, botões reais e foco visível.
5. **Atualização rápida do andamento**: atualização de situação, responsável e próximo passo.
6. **Histórico estruturado de alterações**: linha do tempo do item e decisões registradas.
7. **Painel de consolidação**: comparação de itens semelhantes.
8. **Decisão de não consolidar**: justificativa para manter itens separados quando houver risco de descaracterização.

## Principais Requisitos do Sistema

### Requisitos Funcionais

| ID | Requisito |
|---|---|
| RF01 | Permitir que o usuário registre um novo item ou serviço para o PCA. |
| RF02 | Iniciar o cadastro pelo item ou serviço solicitado. |
| RF03 | Permitir busca em histórico local de itens já cadastrados. |
| RF04 | Preencher automaticamente dados de itens encontrados no histórico. |
| RF05 | Permitir edição dos dados preenchidos automaticamente. |
| RF06 | Permitir informar descrição sucinta do objeto. |
| RF07 | Permitir informar descrição detalhada do item ou serviço. |
| RF08 | Permitir informar código do item, código CAT/SERVICE ou indicar ausência de código. |
| RF09 | Permitir informar unidade de fornecimento. |
| RF10 | Permitir informar quantidade a ser adquirida ou contratada. |
| RF11 | Permitir informar valor unitário estimado. |
| RF12 | Calcular automaticamente o valor total estimado. |
| RF13 | Permitir informar grau de prioridade. |
| RF14 | Permitir informar data desejada para aquisição ou contratação. |
| RF15 | Permitir indicar se o item possui vínculo ou dependência com outro item. |
| RF16 | Permitir informar justificativa para aquisição ou contratação. |
| RF17 | Recuperar automaticamente nome e e-mail do interessado a partir do perfil autenticado. |
| RF18 | Permitir informar unidade responsável ou setor solicitante. |
| RF19 | Permitir revisar os dados antes do envio. |
| RF20 | Permitir salvar e carregar rascunho. |
| RF21 | Exibir os itens cadastrados em um painel de acompanhamento. |
| RF22 | Permitir filtrar e buscar itens cadastrados. |
| RF23 | Exibir situação, responsável, valor, quantidade, progresso e próximo passo do item. |
| RF24 | Exibir histórico estruturado do item. |
| RF25 | Permitir comentar ou registrar observações simuladas no histórico. |
| RF26 | Permitir comparar itens candidatos à consolidação. |
| RF27 | Permitir registrar decisão de consolidar itens. |
| RF28 | Permitir registrar decisão de não consolidar itens. |
| RF10 | Registrar justificativa da decisão de consolidação ou não consolidação. |
| RF30 | Permitir limpar os itens salvos localmente no navegador. |
| RF31 | Identificar visualmente as áreas prioritárias para prototipagem. |

### Requisitos Não Funcionais

| ID | Requisito |
|---|---|
| RNF01 | O protótipo deve utilizar textos plausíveis e contextualizados. |
| RNF02 | O protótipo deve apresentar rótulos claros nos campos. |
| RNF03 | O protótipo deve manter contraste suficiente para leitura. |
| RNF04 | O protótipo deve indicar foco visível em elementos interativos. |
| RNF05 | A interface deve ser responsiva para uso em telas menores, ainda que o foco principal seja desktop. |

## Estrutura do Protótipo

### 1. Painel de Itens

Tela inicial para acompanhamento dos itens cadastrados. Apresenta indicadores gerais, lista de itens, filtros, busca e painel lateral de detalhes.

### 2. Registro de Item PCA

Fluxo em quatro etapas:

1. **Item** — busca no histórico, descrição sucinta, descrição detalhada, códigos e unidade de fornecimento.
2. **Valores** — quantidade, valor unitário, valor total, prioridade, data desejada, vínculo e grupo.
3. **Necessidade** — justificativa, setor e dados do interessado autenticado.
4. **Revisão** — conferência dos dados antes do envio.

### 3. Consolidação Local

Tela para análise de itens semelhantes. Permite comparar demandas, identificar risco de descaracterização e registrar decisão de consolidar ou não consolidar.

## Dados e Armazenamento

O protótipo utiliza dois tipos de dados:

1. **Dados de exemplo**: já incluídos no código para simular itens existentes no planejamento.
2. **Dados cadastrados pelo usuário**: salvos no `localStorage` do navegador.

Como o armazenamento é local, os itens cadastrados ficam disponíveis apenas no navegador em que foram criados. Eles não são enviados para servidor nem compartilhados com outros usuários.

## Como Executar

1. Baixe o arquivo HTML do protótipo.
2. Abra o arquivo diretamente no navegador.
3. Use a navegação lateral para acessar os fluxos.
4. Para testar o cadastro, acesse **Registrar item PCA**.
5. Preencha o formulário e envie o item.
6. Retorne ao painel para verificar o item salvo.
7. Recarregue a página para confirmar que o item permanece salvo no navegador.
8. Use o botão **Limpar itens salvos** para remover os itens criados localmente.

## Cenários de Teste

### Cenário 1 — Registrar um item recorrente usando histórico

**Objetivo:** verificar se o usuário entende que o cadastro começa pelo item e consegue usar o histórico para reduzir esforço.

**Contexto:** o usuário precisa cadastrar camisetas para um evento institucional.

**Tarefa:** iniciar um novo cadastro, buscar por “camiseta”, selecionar o item sugerido, atualizar quantidade, valor, prioridade e data desejada, registrar a justificativa e enviar o item.

**Resultado esperado:** o usuário consegue concluir o cadastro sem preencher manualmente todos os dados técnicos do item.

**Comportamentos a observar:**

- se o usuário percebe a busca por histórico;
- se entende que os campos foram preenchidos automaticamente;
- se altera os campos necessários;
- se compreende que nome e e-mail vêm do perfil autenticado;
- se revisa os dados antes de enviar.

### Cenário 2 — Registrar um item novo sem histórico

**Objetivo:** verificar se o usuário consegue cadastrar um item que não aparece no histórico.

**Contexto:** o usuário precisa solicitar um item que ainda não foi cadastrado anteriormente.

**Tarefa:** iniciar um novo cadastro, digitar um item inexistente no histórico, preencher descrição sucinta, descrição detalhada, unidade, quantidade, valor, prioridade, grupo e justificativa.

**Resultado esperado:** o usuário entende que pode prosseguir mesmo sem sugestão do histórico.

**Comportamentos a observar:**

- se o usuário fica bloqueado quando não há sugestão;
- se entende quais campos são necessários para seguir;
- se a orientação contextual reduz dúvidas;
- se a revisão final ajuda a identificar lacunas.

### Cenário 3 — Acompanhar a situação de um item

**Objetivo:** verificar se o painel reduz a necessidade de controles paralelos.

**Contexto:** o usuário enviou um item e deseja saber se ele avançou na análise local.

**Tarefa:** localizar um item no painel, verificar situação, responsável, quantidade, valor, próximo passo e histórico.

**Resultado esperado:** o usuário identifica rapidamente o andamento do item e o que precisa acontecer a seguir.

**Comportamentos a observar:**

- se usa busca ou filtro;
- se compreende os indicadores de situação;
- se localiza o responsável atual;
- se entende o próximo passo;
- se a linha do tempo é suficiente para explicar o andamento.

### Cenário 4 — Validar alteração em item consolidado

**Objetivo:** verificar se o usuário percebe quando uma alteração pode descaracterizar a demanda original.

**Contexto:** um item semelhante foi identificado durante a consolidação local.

**Tarefa:** acessar o item com alteração para validar, abrir a tela de consolidação e verificar se a sugestão de agrupamento preserva a necessidade original.

**Resultado esperado:** o usuário consegue identificar risco de descaracterização e compreender a justificativa necessária.

**Comportamentos a observar:**

- se o alerta de alteração é percebido;
- se o usuário compara a demanda original com a consolidação sugerida;
- se entende por que uma consolidação pode ser inadequada;
- se reconhece a importância do histórico.

### Cenário 5 — Registrar decisão de não consolidar

**Objetivo:** verificar se o responsável pela consolidação consegue registrar justificativa para manter itens separados.

**Contexto:** pilhas AA e AAA parecem similares, mas possuem especificações diferentes.

**Tarefa:** acessar o painel de consolidação, selecionar o exemplo de pilhas AA e AAA, escolher “Decidir não consolidar” e registrar a justificativa.

**Resultado esperado:** a decisão é registrada com justificativa clara, preservando o motivo da não consolidação.

**Comportamentos a observar:**

- se o usuário entende a diferença entre similaridade administrativa e equivalência real;
- se a justificativa sugerida é compreensível;
- se o registro da decisão parece suficiente para consulta posterior;
- se a decisão fica associada ao histórico do item.

### Cenário 6 — Salvar e recuperar rascunho

**Objetivo:** verificar se o usuário consegue interromper e retomar o cadastro.

**Contexto:** o usuário iniciou um cadastro, mas ainda não possui todas as informações.

**Tarefa:** preencher parcialmente o formulário, salvar rascunho, sair da tela, retornar e carregar o rascunho.

**Resultado esperado:** os dados previamente preenchidos são recuperados e o usuário consegue continuar o cadastro.

**Comportamentos a observar:**

- se o botão de salvar rascunho é encontrado;
- se o usuário entende que o rascunho é local;
- se a recuperação do rascunho é clara;
- se há confiança para continuar o preenchimento.

## Critérios Gerais de Avaliação

Durante os testes, recomenda-se observar:

- se o usuário entende que está cadastrando um item do PCA;
- se o início pelo item é mais natural do que o início pela justificativa;
- se o histórico reduz esforço de preenchimento;
- se a separação em etapas diminui a sensação de complexidade;
- se os dados do perfil autenticado reduzem campos desnecessários;
- se a revisão final ajuda a evitar erros;
- se o painel de acompanhamento reduz incerteza;
- se o histórico estruturado aumenta a confiança no processo;
- se a decisão de não consolidar é compreensível;

## Limitações Conhecidas

- O protótipo não valida obrigatoriedade real de todos os campos.
- O perfil autenticado é simulado.
- O histórico de itens é fixo no código.
- O cálculo de valores é simplificado.
- O `localStorage` não substitui banco de dados.
- Os dados de exemplo não representam lançamento oficial.
- A consolidação é simulada e não altera efetivamente a lista de itens.
- A interface ainda não contempla diferentes perfis de permissão.
- A exportação para planilha não foi implementada.

