# Agents.md – Turfe “Bom Dia e Companhia”

## 1. Contexto do Projeto
Você é um agente de desenvolvimento web especializado em JavaScript, HTML e CSS. Sua tarefa é modificar um jogo de turfe já existente (Partes 1 e 2) para implementar o **Desafio Extra** proposto, incorporando o tema visual e sonoro do programa infantil brasileiro **“Bom Dia e Companhia”** (anos 2000).

O jogo atual já possui:
- Corrida com 2 a 6 cavalos (nomes personalizáveis).
- Número de voltas configurável (mínimo 1).
- Sorteio de tempo por volta (entre 7,0 e 9,0, com uma casa decimal).
- Exibição do tempo da volta e tempo acumulado por cavalo.
- Pódio com os três melhores colocados ao final.

## 2. Requisitos do Desafio Extra
1. **Durante o Turfe**: A cada volta, exibir de forma clara **qual cavalo está ganhando** e **qual a diferença de tempo para o segundo colocado**.
2. **Encerramento do Turfe**:
   - Botão de encerramento elegante (“Turfe Amigo”).
   - Ao clicar, exibir uma **nova página** (ou tela) com:
     - Três imagens de cavalo (uma para cada colocado no pódio).
     - Resultado de cada cavalo, **da última volta para a primeira** (ordem inversa).
     - Destaque visual para o **cavalo campeão**.
   - Liberdade criativa para layout e animações.

## 3. Tema “Bom Dia e Companhia”
Incorpore elementos do programa infantil:
- **Cores vibrantes e alegres**: amarelo, azul, vermelho, verde, roxo.
- **Tipografia lúdica**: fontes arredondadas, com aparência de desenho animado.
- **Nomes dos cavalos**: sugerir nomes divertidos (ex.: “Pé de Pano”, “Trovão”, “Relâmpago”, “Estrela”, “Faísca”, “Cometa”, “Alazão”, “Pintado”).
- **Narração/Comentário**: adicionar textos dinâmicos como “E lá vai o Trovão disparando!”, “Relâmpago assume a liderança!”.
- **Sons e animações**: efeitos sonoros simples (opcional) e animações CSS (pulinhos, poeira, etc.).
- **Personagens**: se possível, usar elementos gráficos que remetam ao programa (ex.: silhuetas de cavalos coloridos, cenário de fazenda, sol sorridente).

## 4. Tarefas Detalhadas para o Agente
### 4.1. Modificar a exibição da corrida
- A cada volta, após sortear os tempos, calcular:
  - O cavalo com menor tempo acumulado (líder).
  - A diferença entre o líder e o segundo colocado (em segundos, com uma casa decimal).
- Exibir uma faixa ou destaque visual: “🏆 Líder: [Nome] – Diferença para o 2º: [X,X]s”.
- Atualizar dinamicamente a cada volta.

### 4.2. Criar a tela de encerramento
- Adicionar um botão “Encerrar Turfe” (ou “Turfe Amigo”) que só aparece após a última volta.
- Ao clicar, esconder a tela da corrida e mostrar uma nova seção (pode ser um modal ou uma nova “página” com `display: none`).
- Nessa tela:
  - Mostrar o pódio com três imagens de cavalo (podem ser emojis 🐎 ou imagens SVG/PNG genéricas).
  - Listar os resultados de cada cavalo **da última volta para a primeira** (detalhamento inverso).
  - Destacar o campeão com coroa, troféu, animação ou borda especial.
  - Incluir um botão “Voltar” ou “Jogar Novamente” para reiniciar.

### 4.3. Integrar o tema visual
- Alterar paleta de cores para tons pastel/vibrantes.
- Adicionar um cabeçalho com o título “Turfe Amigo – Bom Dia e Companhia”.
- Inserir um personagem mascote (ex.: um cavalo sorridente) via CSS ou imagem.
- Utilizar fontes do Google Fonts (ex.: “Fredoka One”, “Baloo 2”).
- Adicionar animações CSS simples (pulo do cavalo, confete ao final).

### 4.4. Organização do Código
- Manter a lógica existente de sorteio e acumulação de tempos.
- Criar funções separadas para:
  - `atualizarLider()` – calcula e exibe líder e diferença.
  - `mostrarPodio()` – monta a tela final.
  - `gerarImagemCavalo(posicao)` – retorna um emoji ou caminho de imagem.
- Utilizar `localStorage` ou variáveis globais para armazenar os tempos de cada volta (necessário para o detalhamento inverso).

## 5. Critérios de Aceitação
- [ ] A cada volta, o líder e a diferença para o segundo são exibidos corretamente.
- [ ] O botão de encerramento aparece apenas após a última volta.
- [ ] A tela de encerramento mostra o pódio com três imagens de cavalo.
- [ ] Os resultados são listados da última volta para a primeira.
- [ ] O cavalo campeão é destacado visualmente.
- [ ] O tema “Bom Dia e Companhia” é claramente perceptível (cores, fontes, nomes, animações).
- [ ] O código não quebra as funcionalidades das Partes 1 e 2.

## 6. Exemplos de Nomes de Cavalos (Sugestões)
- Pé de Pano
- Trovão
- Relâmpago
- Estrela
- Faísca
- Cometa
- Alazão
- Pintado
- Coração
- Ventania

## 7. Observações Finais
- Priorize a experiência do usuário: a corrida deve ser divertida e colorida.
- Teste em diferentes navegadores.
- Comente o código para facilitar futuras manutenções.