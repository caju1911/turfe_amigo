# Agents.md – Corrida de Cavalos Estilo "Bom Dia e Companhia"

## 1. Contexto do Projeto
Você é um agente de desenvolvimento web (HTML, CSS, JavaScript). Sua tarefa é evoluir um jogo de turfe existente para a versão "Desafio Extra", adicionando uma forte identidade visual baseada no programa infantil "Bom Dia e Companhia" (SBT, anos 2000) e implementando um sistema de apostas com roleta de prêmios.

## 2. Referências Visuais (MUITO IMPORTANTE)
- **Cavalos e Pista:** Devem ter estética de brinquedo de plástico (estilo Playmobil). A pista deve ser segmentada nas cores verde e amarelo (como um tabuleiro). Os cavalos devem ter pequenos jóqueis.
- **Roleta:** Deve ser uma réplica em CSS/HTML da roleta do programa. Fatias coloridas (amarelo, azul, vermelho), textos com os prêmios (Pictureka, Barbie, Celular, PSP, etc.), e uma seta no topo. Na base, a clássica divisão "Meninos" (Azul) e "Meninas" (Vermelho/Rosa).

## 3. Novas Funcionalidades (Desafio Extra + Apostas)
1.  **Sistema de Apostas:**
    - Antes da corrida começar, o usuário deve escolher em qual cavalo deseja apostar (via botões ou select).
    - O jogo deve guardar essa escolha.
2.  **Durante o Turfe:**
    - Atualizar a cada volta quem está na liderança e a diferença para o segundo colocado.
3.  **Tela de Encerramento e Pódio:**
    - Exibir o pódio (3 melhores) com imagens de cavalos.
    - Mostrar o histórico da última volta para a primeira.
    - Destacar o cavalo campeão.
    - **Condição de Vitória da Aposta:** Se o cavalo apostado for o campeão, habilitar o botão "Girar a Roleta!". Se perder, exibir uma mensagem amigável ("Não foi dessa vez!").
4.  **A Roleta de Prêmios:**
    - Se o jogador ganhar a aposta, exibir a roleta.
    - A roleta deve girar (animação CSS) e parar em um prêmio aleatório.
    - Exibir um alerta ou modal com o prêmio ganho.

## 4. Tarefas de Implementação

### 4.1. UI/UX (Estilo Visual)
- **Pista:** Use `repeating-linear-gradient` no CSS para criar o efeito de pista verde/amarela segmentada.
- **Cavalos:** Use emojis 🐎 ou crie formas em CSS que lembrem plástico (brilho, bordas arredondadas).
- **Roleta:** Use `conic-gradient` para criar as fatias coloridas. Adicione a seta no topo com `clip-path` ou SVG. Crie a animação de giro com `transform: rotate()` e `transition` no CSS.

### 4.2. Lógica de Programação (JS)
- `iniciarCorrida()`: Só deve rodar se o usuário tiver feito uma aposta.
- `calcularVencedor()`: Ao final das voltas, verifica qual cavalo tem o menor tempo acumulado.
- `verificarAposta()`: Compara o vencedor com o cavalo apostado.
- `girarRoleta()`: Gera um número aleatório (ex: 0 a 360 graus) para definir onde a roleta vai parar e calcula qual prêmio foi sorteado com base no ângulo.

### 4.3. Lista de Prêmios Sugeridos para a Roleta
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

## 5. Critérios de Aceitação
- [ ] O usuário consegue escolher um cavalo para apostar antes de começar.
- [ ] A corrida exibe o líder e a diferença a cada volta.
- [ ] A pista tem visual segmentado e os cavalos lembram brinquedos.
- [ ] O pódio final destaca o campeão e lista os resultados em ordem inversa.
- [ ] Se o cavalo apostado ganhar, a roleta aparece e gira suavemente.
- [ ] A roleta para em um prêmio aleatório e o exibe para o usuário.