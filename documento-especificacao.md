# Documento de Especificação – Corrida de Cavalos "Bom Dia e Companhia"

## 1. Contexto
O projeto Turfe foi desenvolvido em JavaScript, HTML e CSS. O jogo permite configurar cavalos, voltas e realizar a corrida com sorteio de tempos. Para a versão final, o jogo será transformado em uma homenagem ao quadro de corrida de cavalos do programa infantil "Bom Dia e Companhia". Além disso, será introduzido um sistema de apostas e uma roleta de prêmios, replicando a experiência clássica do programa de TV.

## 2. Objetivo
Proporcionar uma experiência nostálgica e interativa, onde o usuário aposta em um cavalo, acompanha a corrida com feedback em tempo real (líder e diferença), visualiza um pódio animado e, caso ganhe a aposta, tem o direito de girar a icônica roleta de prêmios do programa.

## 3. Escopo
- **Dentro do escopo:**
    - Sistema de aposta pré-corrida (selecionar o cavalo vencedor).
    - Estilização visual de pista de brinquedo (segmentos verde/amarelo) e cavalos estilo "Playmobil".
    - Exibição de líder e diferença de tempo a cada volta.
    - Tela de pódio com imagens dos 3 primeiros e histórico de resultados (ordem inversa).
    - Desbloqueio da "Roleta do Bom Dia e Cia" caso a aposta seja vencedora.
    - Animação de giro da roleta em CSS com resultado aleatório de prêmios.
- **Fora do escopo:**
    - Apostas com dinheiro real.
    - Uso de imagens protegidas por direitos autorais (devem ser usadas representações em CSS/emojis ou imagens de uso livre que remetam ao tema).
    - Sistema de usuários e login.

## 4. Funcionalidades
- **Configuração e Aposta:** O usuário define nomes, número de cavalos e voltas. Antes de iniciar, escolhe o cavalo em que vai apostar.
- **Corrida:** Acompanha as voltas em uma pista visual segmentada. Vê quem está na frente e a diferença para o 2º.
- **Pódio:** Ao final, vê os três melhores e o histórico da corrida.
- **Roleta:** Se acertou o campeão, clica no botão da roleta, que gira e sorteia um brinde (ex: "Ganhou um Pictureka!").

## 5. Regras de Negócio
- O usuário é obrigado a escolher um cavalo para apostar antes de clicar em "Dar a Largada".
- O líder da corrida é o cavalo com o menor tempo acumulado até a volta atual.
- A diferença exibida é sempre entre o 1º e o 2º colocado.
- A roleta só é liberada se o cavalo apostado terminar a corrida em 1º lugar.
- O resultado da roleta (prêmio) é puramente aleatório.
- A lista de resultados no pódio deve ser decrescente (da última volta para a primeira).

## 6. Interface (Diretrizes Visuais)
- **Pista:** Fundo verde com linhas amarelas horizontais simulando a esteira de plástico do brinquedo.
- **Cavalos:** Devem ter um visual cartunesco/plástico.
- **Roleta:** 
    - Formato circular com fatias (vermelho, azul, amarelo).
    - Texto radial (ou em cada fatia) com os nomes dos prêmios.
    - Uma seta vermelha no topo apontando para as fatias.
    - Base da roleta com as opções "MENINOS" (fundo azul) e "MENINAS" (fundo rosa/vermelho).
- **Cores:** Paleta infantil vibrante (azul, amarelo, vermelho, verde).

## 7. Critérios de Aceitação
- [ ] O usuário não consegue iniciar a corrida sem antes apostar em um cavalo.
- [ ] A corrida atualiza a cada volta o líder e a diferença de tempo.
- [ ] O layout da pista e dos cavalos remete à estética de brinquedos de plástico.
- [ ] O pódio exibe a ordem inversa das voltas (última volta primeiro) e destaca o campeão.
- [ ] Se o jogador errar a aposta, a roleta não é exibida (ou aparece bloqueada).
- [ ] Se o jogador acertar, a roleta aparece e gira de forma fluida.
- [ ] A roleta sorteia e exibe um prêmio ao parar.