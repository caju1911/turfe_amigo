# Agents.md – Corrida de Cavalos Estilo "Bom Dia e Companhia"

## 1. Contexto do Projeto
Você é um agente de desenvolvimento web full-stack (HTML, CSS e JavaScript). Sua tarefa é evoluir um jogo de turfe já existente (com lógica de sorteio e voltas configuráveis) para a versão "Desafio Extra". O jogo deve ser totalmente ambientado no quadro de corrida de cavalos do programa infantil "Bom Dia e Companhia" (SBT, anos 2000) e incluir um sistema de apostas com uma roleta de prêmios.

## 2. Referências Visuais (O que deve ser construído)
Você tem total liberdade criativa para escrever o HTML e o CSS, mas o resultado final **deve** remeter visualmente às seguintes referências:
- **Cavalos e Pista:** A pista deve lembrar uma esteira de plástico segmentada (listras verde e amarelo). Os cavalos devem ter estética de brinquedos de plástico (estilo Playmobil), com jóqueis e cores sólidas. Fique à vontade para usar emojis, SVGs ou CSS puro (como bordas arredondadas e efeitos de brilho) para representá-los.
- **Roleta de Prêmios (Clássica 2007-2010):** Deve ser uma representação fiel em tela. Um círculo dividido em fatias coloridas (amarelo, azul e vermelho), contendo textos com prêmios nostálgicos (ex: Pictureka, Barbie, PSP). Deve ter uma seta no topo e, na base, a clássica divisão visual entre "Meninos" (azul) e "Meninas" (vermelho/rosa).
- **Não use imagens externas:** Para garantir que o projeto rode sem erros de arquivos faltando, construa toda a identidade visual (roleta, setas, pista) usando apenas **HTML, CSS puro e emojis**. 

## 3. Novas Funcionalidades (Desafio Extra + Apostas)
1.  **Sistema de Apostas (Pré-corrida):**
    - Antes de clicar em "Dar a Largada", o usuário deve selecionar em qual cavalo deseja apostar.
    - A corrida não pode iniciar se nenhuma aposta for feita.
2.  **Durante o Turfe (Feedback em Tempo Real):**
    - A cada volta, o sistema deve calcular e exibir na tela: **Quem é o líder** e **Qual a diferença de tempo para o 2º colocado** (ex: "Líder: Trovão - Vantagem: 0.4s").
3.  **Encerramento e Pódio:**
    - O botão "Encerrar Turfe" só deve aparecer após a última volta.
    - Ao clicar, exibir o pódio com os 3 primeiros colocados.
    - Listar o histórico de resultados de cada cavalo **da última volta para a primeira** (ordem inversa).
    - Destacar visualmente o cavalo campeão (com coroa, troféu ou animação).
4.  **Validação da Aposta e a Roleta:**
    - Se o cavalo apostado ganhar, exiba um botão chamativo: "Girar a Roleta!".
    - Se o cavalo apostado perder, exiba uma mensagem amigável ("Que pena, não foi dessa vez!").
    - **A Roleta:** Ao clicar no botão, a roleta deve girar (use animações CSS fluidas) e parar aleatoriamente em uma das fatias, revelando o prêmio ganho.

## 4. Lógica de Programação (JavaScript)
- Mantenha a lógica existente de sorteio de tempos (7.0 a 9.0) e cálculo de tempo acumulado.
- Crie funções separadas para:
    - `validarAposta()`: Garante que o usuário escolheu um cavalo antes de iniciar.
    - `calcularLiderVolta()`: Roda ao fim de cada volta para atualizar o painel de liderança.
    - `verificarVencedor()`: Compara o tempo total de todos os cavalos ao final.
    - `checarAposta()`: Verifica se o ID do cavalo vencedor é igual ao ID do cavalo apostado.
    - `girarRoleta()`: Gera um valor de rotação aleatório em graus (ex: entre 1000 e 2000 graus, para dar várias voltas) e calcula, com base no ângulo final, qual prêmio foi sorteado.
- **Armazenamento:** Utilize arrays ou objetos para guardar o histórico de cada volta (necessário para listar em ordem inversa no pódio).

## 5. Lista de Prêmios Sugeridos para a Roleta
Distribua esses prêmios nas fatias da roleta:
- Pictureka
- Barbie
- PSP
- Max Steel
- Cara a Cara
- Hot Wheels
- R$ 1.000,00
- Computador
- Celular
- Pasta Térmica

## 6. Critérios de Aceitação
- [ ] O código HTML/CSS é construído do zero, sem dependência de imagens externas (tudo via código/emojis).
- [ ] O layout da pista e dos cavalos remete à estética de brinquedos de plástico.
- [ ] O usuário não consegue iniciar a corrida sem antes fazer uma aposta.
- [ ] A corrida exibe o líder e a diferença de tempo para o 2º colocado a cada volta.
- [ ] O pódio final lista os resultados da última volta para a primeira e destaca o campeão.
- [ ] A roleta só é desbloqueada se o cavalo apostado vencer.
- [ ] A roleta gira suavemente via CSS e exibe o prêmio correto com base no ângulo sorteado no JavaScript.
- [ ] Toda a identidade visual (cores, roleta, pódio) remete ao programa "Bom Dia e Companhia".

## 7. Metodologia de Trabalho e Validação
- **Autonomia Técnica:** Você tem total liberdade para escrever o código, criar a estrutura de arquivos e resolver problemas de lógica sem pedir permissão a cada passo.
- **Validação por Milestones:** Não faça micro-perguntas (ex: "qual a cor do botão?"). Em vez disso, desenvolva em blocos lógicos e pare para validação apenas nos seguintes momentos:
    1. **Milestone 1:** Estrutura visual base (Pista, botões e área dos cavalos).
    2. **Milestone 2:** Lógica de corrida funcionando (Sorteio de tempos, aposta e cálculo de líder).
    3. **Milestone 3:** Tela de pódio e a Roleta (Giro e resultado).
- **Resolução de Erros:** Se você encontrar um erro de código (ex: um loop infinito), tente corrigir sozinho pelo menos duas vezes antes de pedir ajuda ao usuário. Mostre no chat o que tentou fazer.