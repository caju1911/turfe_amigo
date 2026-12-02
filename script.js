// =====================================================================
// TURFE DO BOM DIA & COMPANHIA — script.js  (Milestone 3)
// Cadastro, aposta obrigatória, sorteio de tempos, líder a cada volta,
// pódio, histórico em ordem inversa e roleta de prêmios.
// =====================================================================

// ---------- configurações ----------
const MIN_CAVALOS = 2
const MAX_CAVALOS = 6
const MAX_VOLTAS = 20            // limite para a corrida não durar uma eternidade
const TEMPO_ENTRE_VOLTAS = 1600  // milissegundos entre uma volta e outra (animação)

// cor de cada cavalo (plástico) e do jóquei — o cavalo 1 sempre é vermelho etc.
const PALETA = [
    { cor: '#e53935', jaq: '#ffd600' },
    { cor: '#1e88e5', jaq: '#ffffff' },
    { cor: '#fb8c00', jaq: '#3949ab' },
    { cor: '#8e24aa', jaq: '#ffeb3b' },
    { cor: '#ec407a', jaq: '#00acc1' },
    { cor: '#eceff1', jaq: '#e53935' }
]

// ---------- dados da corrida ----------
let listaCavalos = []      // todos os cavalos cadastrados: {id, nome, cor, jaq, tempoAcumulado}
let participantes = []     // os cavalos que realmente correm nesta corrida
let historicoVoltas = []   // uma entrada por volta: {volta, resultados: [...]} (o pódio vai usar no M3)
let qtdVoltas = 0
let voltaAtual = 0
let apostaId = null        // id do cavalo apostado
let corridaEmAndamento = false
let temporizador = null

// ---------- atalhos para os elementos ----------
const el = id => document.getElementById(id)
const ipt_nomeCavalo = el('ipt_nomeCavalo')
const ipt_qtdVoltas = el('ipt_qtdVoltas')
const ipt_qtdCavalos = el('ipt_qtdCavalos')
const btn_cadastrar = el('btn_cadastrar')
const btn_largada = el('btn_largada')
const btn_encerrar = el('btn_encerrar')
const lista_cadastrados = el('lista_cadastrados')
const div_msg1 = el('div_msg1')
const div_msg2 = el('div_msg2')
const div_apostas = el('div_apostas')
const div_lider = el('div_lider')
const pista = el('pista')
const sec_podio = el('sec_podio')
const sec_roleta = el('sec_roleta')
const div_podio = el('div_podio')
const div_historico = el('div_historico')
const div_ganhou = el('div_ganhou')
const div_perdeu = el('div_perdeu')
const msg_ganhou = el('msg_ganhou')
const msg_perdeu = el('msg_perdeu')
const btn_roleta = el('btn_roleta')
const roleta_area = el('roleta_area')
const roleta_disco = el('roleta_disco')
const div_premio = el('div_premio')

// os prêmios são lidos direto das fatias do HTML (na ordem em que aparecem),
// assim o HTML e o JavaScript nunca ficam diferentes um do outro
const PREMIOS = [...document.querySelectorAll('#roleta_disco .fatia')].map(f => f.textContent.trim())
const GRAUS_POR_FATIA = 360 / PREMIOS.length   // 10 fatias = 36 graus cada
const DURACAO_GIRO = 6000                      // precisa ser igual ao "transition" da roleta no CSS (6s)

// ---------- estado da roleta ----------
let acertouAposta = false
let roletaGirando = false
let roletaJaGirou = false
let timerRoleta = null

// ---------- utilidades ----------

// os nomes são digitados pelo usuário, então "escapamos" antes de colocar no HTML
function escapar(texto) {
    return String(texto)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

function mostrarMensagem(elemento, texto, tipo) {
    elemento.textContent = texto
    elemento.className = 'mensagem ' + (tipo || '')
}

function mostrar(elemento) { elemento.classList.remove('oculto') }
function esconder(elemento) { elemento.classList.add('oculto') }

// monta o cavalinho de brinquedo (o CSS faz o desenho)
function cavaloHTML(cavalo, pos) {
    // só o cavalo da pista (que recebe "pos") ganha id; nos cartões de aposta o id repetiria
    const posicao = pos === undefined ? '' : `;--pos:${pos}`
    const idAttr = pos === undefined ? '' : ` id="cavalo_${cavalo.id}"`
    return `<div class="cavalo"${idAttr} style="--cor:${cavalo.cor};--jaq:${cavalo.jaq}${posicao}">` +
        `<i class="perna"></i><i class="perna"></i><i class="perna"></i><i class="perna"></i>` +
        `<i class="pescoco"></i><i class="cabeca"></i><i class="corpo"><b>${cavalo.id}</b></i><i class="jq"></i></div>`
}

// ---------- 1. CADASTRO ----------
function cadastrar() {
    if (corridaEmAndamento) {
        mostrarMensagem(div_msg1, 'Espere a corrida terminar para cadastrar outro cavalo!', 'erro')
        return
    }

    const nome = ipt_nomeCavalo.value.trim()
    const jaExiste = listaCavalos.some(c => c.nome.toLowerCase() === nome.toLowerCase())

    if (nome === '') {
        mostrarMensagem(div_msg1, 'Não é possível cadastrar um cavalo sem nome!', 'erro')
    } else if (listaCavalos.length >= MAX_CAVALOS) {
        mostrarMensagem(div_msg1, 'Número máximo de cavalos atingido!', 'erro')
    } else if (jaExiste) {
        mostrarMensagem(div_msg1, 'Já existe um cavalo com esse nome. Escolha outro!', 'erro')
    } else {
        const indice = listaCavalos.length
        listaCavalos.push({
            id: indice + 1,
            nome: nome,
            cor: PALETA[indice].cor,
            jaq: PALETA[indice].jaq,
            tempoAcumulado: 0
        })
        ipt_nomeCavalo.value = ''
        ipt_nomeCavalo.focus()
        renderCadastrados()
        renderApostas()
        mostrarMensagem(div_msg1, `Cavalo adicionado com sucesso! Total de cavalos adicionados: ${listaCavalos.length}`, 'ok')
    }
}

function renderCadastrados() {
    lista_cadastrados.innerHTML = listaCavalos
        .map(c => `<li class="chip" style="--cor:${c.cor}">${c.id} · ${escapar(c.nome)}</li>`)
        .join('')
}

// ---------- 2. APOSTA ----------

// quais cavalos aparecem para apostar: os N primeiros (N = quantos vão correr),
// ou todos os cadastrados enquanto o N ainda não foi digitado
function cavalosParaApostar() {
    const n = Number(ipt_qtdCavalos.value)
    const nValido = Number.isInteger(n) && n >= MIN_CAVALOS && n <= listaCavalos.length
    return nValido ? listaCavalos.slice(0, n) : listaCavalos
}

function apostaSelecionada() {
    const marcado = document.querySelector('input[name="aposta"]:checked')
    return marcado ? Number(marcado.value) : null
}

function renderApostas() {
    const anterior = apostaSelecionada()
    const cavalos = cavalosParaApostar()

    if (cavalos.length === 0) {
        div_apostas.innerHTML = '<p class="vazio">Cadastre os cavalos acima para poder apostar. 🐴</p>'
        return
    }

    div_apostas.innerHTML = cavalos.map(c => `
        <label class="aposta">
            <input type="radio" name="aposta" value="${c.id}">
            <span class="aposta-card">
                ${cavaloHTML(c)}
                <strong class="aposta-nome">${escapar(c.nome)}</strong>
                <span class="selo">🎟️ Aposta feita!</span>
            </span>
        </label>`).join('')

    // mantém a aposta marcada, se esse cavalo ainda estiver na lista
    if (anterior !== null) {
        const radio = document.querySelector(`input[name="aposta"][value="${anterior}"]`)
        if (radio) radio.checked = true
    }
}

// Garante que o usuário escolheu um cavalo antes de largar
function validarAposta() {
    apostaId = apostaSelecionada()
    if (apostaId === null) {
        mostrarMensagem(div_msg2, 'Faça sua aposta antes de largar! 🎟️ Escolha um cavalo acima.', 'erro')
        el('sec_aposta').scrollIntoView({ behavior: 'smooth', block: 'center' })
        return false
    }
    return true
}

// ---------- 3. CORRIDA ----------

function validarConfiguracao() {
    const voltas = Number(ipt_qtdVoltas.value)
    const qtdCavalos = Number(ipt_qtdCavalos.value)

    if (ipt_qtdVoltas.value.trim() === '' || !Number.isInteger(voltas) || voltas <= 0 || voltas > MAX_VOLTAS) {
        mostrarMensagem(div_msg2, `Insira um número válido de voltas (de 1 a ${MAX_VOLTAS})!`, 'erro')
        return false
    }
    if (ipt_qtdCavalos.value.trim() === '' || !Number.isInteger(qtdCavalos) || qtdCavalos < MIN_CAVALOS) {
        mostrarMensagem(div_msg2, `O turfe deve ter no mínimo ${MIN_CAVALOS} cavalos!`, 'erro')
        return false
    }
    if (qtdCavalos > MAX_CAVALOS) {
        mostrarMensagem(div_msg2, `O turfe deve ter no máximo ${MAX_CAVALOS} cavalos!`, 'erro')
        return false
    }
    if (listaCavalos.length < qtdCavalos) {
        mostrarMensagem(div_msg2, `Você adicionou apenas ${listaCavalos.length} cavalos. Adicione mais cavalos!`, 'erro')
        return false
    }
    return true
}

// trava ou destrava tudo o que não pode mudar durante a corrida
function travarCampos(travar) {
    ipt_nomeCavalo.disabled = travar
    btn_cadastrar.disabled = travar
    ipt_qtdVoltas.disabled = travar
    ipt_qtdCavalos.disabled = travar
    btn_largada.disabled = travar
    document.querySelectorAll('input[name="aposta"]').forEach(r => r.disabled = travar)
}

// botão "Dar a Largada"
function iniciar() {
    if (corridaEmAndamento) return
    if (!validarConfiguracao()) return
    if (!validarAposta()) return

    qtdVoltas = Number(ipt_qtdVoltas.value)
    const qtdCavalos = Number(ipt_qtdCavalos.value)

    // quem corre são os primeiros cavalos cadastrados
    participantes = listaCavalos.slice(0, qtdCavalos)

    // a aposta tem que ser em um cavalo que está na corrida
    if (!participantes.some(c => c.id === apostaId)) {
        mostrarMensagem(div_msg2, 'Você apostou em um cavalo que não vai correr. Escolha outro!', 'erro')
        return
    }

    // zera tudo para uma corrida nova
    participantes.forEach(c => c.tempoAcumulado = 0)
    historicoVoltas = []
    voltaAtual = 0
    corridaEmAndamento = true

    // corrida nova: esconde o pódio e a roleta da corrida anterior
    esconder(sec_podio)
    esconder(sec_roleta)
    resetarRoleta()

    montarPista()
    mostrar(pista)
    mostrar(div_lider)
    esconder(btn_encerrar)
    travarCampos(true)

    const apostado = participantes.find(c => c.id === apostaId)
    mostrarMensagem(div_msg2, `🚦 Largada! Você apostou no ${apostado.nome}. Boa sorte!`, 'ok')
    div_lider.innerHTML = `<span class="lid-volta">🔄 Volta <b>0</b> de <b>${qtdVoltas}</b></span>` +
        `<span class="lid-texto">⏳ Os cavalos estão se preparando...</span>`

    temporizador = setTimeout(correrVolta, 900)
}

// desenha uma raia para cada participante, todos na linha de largada (--pos: 0)
function montarPista() {
    const raias = participantes.map((c, i) => `
        <div class="raia" id="raia_${c.id}">
            <div class="raia-num">
                <span class="rank-medalha"></span>
                <b class="rank">–</b>
                <small class="rank-nome">${escapar(c.nome)}</small>
            </div>
            <div class="faixa">
                <div class="largada"></div><div class="chegada"></div>
                ${cavaloHTML(c, 0).replace('class="cavalo"', 'class="cavalo galopando"')}
            </div>
        </div>`).join('')

    pista.innerHTML = `<div class="pista-topo"><span>🚦 LARGADA</span><span>CHEGADA 🏁</span></div>${raias}`
}

// sorteia o tempo de uma volta: entre 7.00 e 9.00 segundos (mesma lógica do código original)
function sortearTempo() {
    return Number((7 + Math.random() * 2).toFixed(2))
}

// roda uma volta inteira e agenda a próxima
function correrVolta() {
    voltaAtual++
    const temposDaVolta = {}

    participantes.forEach(c => {
        const tempo = sortearTempo()
        temposDaVolta[c.id] = tempo
        c.tempoAcumulado = Number((c.tempoAcumulado + tempo).toFixed(2))
    })

    calcularLiderVolta(voltaAtual, temposDaVolta)
    atualizarPosicoes()

    if (voltaAtual < qtdVoltas) {
        temporizador = setTimeout(correrVolta, TEMPO_ENTRE_VOLTAS)
    } else {
        finalizarCorrida()
    }
}

// Roda ao fim de cada volta: descobre o líder (menor tempo acumulado),
// a vantagem para o 2º colocado, guarda no histórico e atualiza o painel
function calcularLiderVolta(volta, temposDaVolta) {
    const ranking = [...participantes].sort((a, b) => a.tempoAcumulado - b.tempoAcumulado)
    const lider = ranking[0]
    const segundo = ranking[1]
    const vantagem = Number((segundo.tempoAcumulado - lider.tempoAcumulado).toFixed(2))

    historicoVoltas.push({
        volta: volta,
        resultados: ranking.map((c, i) => ({
            id: c.id,
            nome: c.nome,
            posicao: i + 1,
            tempoVolta: temposDaVolta[c.id],
            acumulado: c.tempoAcumulado
        }))
    })

    const textoVantagem = vantagem === 0 ? '0.00s (empate!)' : vantagem.toFixed(2) + 's'
    div_lider.innerHTML =
        `<span class="lid-volta">🔄 Volta <b>${volta}</b> de <b>${qtdVoltas}</b></span>` +
        `<span class="lid-texto">👑 Líder: <b>${escapar(lider.nome)}</b> - Vantagem: <b>${textoVantagem}</b></span>`

    // mostra a colocação de cada cavalo na aba da raia (medalha + 1º, 2º...) e destaca o líder
    const medalhas = ['🥇', '🥈', '🥉']
    ranking.forEach((c, i) => {
        const raia = el('raia_' + c.id)
        raia.querySelector('.rank').textContent = (i + 1) + 'º'
        raia.querySelector('.rank-medalha').textContent = medalhas[i] || ''
        raia.classList.toggle('lider', i === 0)
    })

    return { lider: lider, vantagem: vantagem }
}

// anda com os cavalos na pista: o líder está sempre em (volta ÷ total de voltas) do caminho
// e os outros ficam para trás na proporção da diferença de tempo
function atualizarPosicoes() {
    const melhorTempo = Math.min(...participantes.map(c => c.tempoAcumulado))
    participantes.forEach(c => {
        const pos = 100 * (voltaAtual / qtdVoltas) * (melhorTempo / c.tempoAcumulado)
        el('cavalo_' + c.id).style.setProperty('--pos', pos.toFixed(1))
    })
}

function finalizarCorrida() {
    document.querySelectorAll('#pista .cavalo').forEach(c => c.classList.remove('galopando'))
    mostrarMensagem(div_msg2, '🏁 Fim da corrida! Clique em "Encerrar Turfe" para ver o resultado.', 'ok')
    mostrar(btn_encerrar)
}

// ---------- 4. FIM DA CORRIDA ----------

// Compara o tempo total de todos os cavalos: o menor tempo vence
function verificarVencedor() {
    return participantes.reduce((melhor, c) => c.tempoAcumulado < melhor.tempoAcumulado ? c : melhor)
}

// O id do cavalo vencedor é igual ao id do cavalo apostado?
function checarAposta(vencedor) {
    return vencedor.id === apostaId
}

// botão "Encerrar Turfe" (só aparece depois da última volta)
function encerrar() {
    const vencedor = verificarVencedor()
    acertouAposta = checarAposta(vencedor)
    const apostado = participantes.find(c => c.id === apostaId)

    mostrarMensagem(div_msg2,
        `🏆 Vencedor: ${vencedor.nome} (${vencedor.tempoAcumulado.toFixed(2)} s).`,
        acertouAposta ? 'ok' : 'erro')

    esconder(btn_encerrar)
    corridaEmAndamento = false
    travarCampos(false)

    renderPodio()
    renderHistorico()
    mostrarResultadoAposta(vencedor, apostado)
    mostrar(sec_podio)
    mostrar(sec_roleta)
    sec_podio.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// ---------- 5. PÓDIO E HISTÓRICO ----------

// ranking final: menor tempo acumulado primeiro
function rankingFinal() {
    return [...participantes].sort((a, b) => a.tempoAcumulado - b.tempoAcumulado)
}

// um degrau do pódio (o campeão ganha coroa, faíscas e troféu)
function degrauHTML(cavalo, lugar) {
    const medalhas = { 1: '🥇', 2: '🥈', 3: '🥉' }
    const campeao = lugar === 1
    return `
        <div class="degrau d${lugar}${campeao ? ' campeao' : ''}">
            <div class="degrau-topo">
                ${campeao ? '<span class="coroa">👑</span><span class="faisca f-esq">✨</span><span class="faisca f-dir">✨</span>' : ''}
                ${cavaloHTML(cavalo)}
                <strong class="placa">${escapar(cavalo.nome)}</strong>
                <span class="tempo">${cavalo.tempoAcumulado.toFixed(2)} s</span>
            </div>
            <div class="degrau-bloco">
                <span class="medalha">${medalhas[lugar]}</span><span class="lugar">${lugar}º</span>
                ${campeao ? '<span class="trofeu">🏆</span>' : ''}
            </div>
        </div>`
}

// pódio com os 3 primeiros (se só correram 2 cavalos, o pódio tem 2 degraus)
function renderPodio() {
    const [primeiro, segundo, terceiro] = rankingFinal()
    div_podio.innerHTML =
        degrauHTML(segundo, 2) +
        degrauHTML(primeiro, 1) +
        (terceiro ? degrauHTML(terceiro, 3) : '')
}

// histórico da ÚLTIMA volta para a PRIMEIRA (ordem inversa do array historicoVoltas)
function renderHistorico() {
    const voltasInvertidas = [...historicoVoltas].reverse()
    div_historico.setAttribute('start', qtdVoltas)

    div_historico.innerHTML = voltasInvertidas.map(v => `
        <li class="volta">
            <h4>Volta ${v.volta}</h4>
            <ul class="tempos">
                ${v.resultados.map(r => `
                <li>
                    <span class="pos${r.posicao === 1 ? ' p1' : ''}">${r.posicao}º</span>
                    <b>${escapar(r.nome)}</b>
                    <span>${r.tempoVolta.toFixed(2)} s</span>
                    <small>acum. ${r.acumulado.toFixed(2)}</small>
                </li>`).join('')}
            </ul>
        </li>`).join('')
}

// ---------- 6. RESULTADO DA APOSTA E ROLETA ----------

// acertou: libera o botão da roleta. Errou: mensagem amigável e roleta travada.
function mostrarResultadoAposta(vencedor, apostado) {
    esconder(div_ganhou)
    esconder(div_perdeu)

    if (acertouAposta) {
        msg_ganhou.innerHTML = `🎉 Você apostou no <b>${escapar(apostado.nome)}</b> e ele ganhou! 🎉`
        mostrar(div_ganhou)
        roleta_area.classList.remove('roleta-bloqueada')
        div_premio.textContent = '🎁 Clique em "Girar a Roleta!" para descobrir seu prêmio!'
    } else {
        msg_perdeu.innerHTML = `😢 Que pena, não foi dessa vez! Você apostou no <b>${escapar(apostado.nome)}</b>, ` +
            `mas o campeão foi o <b>${escapar(vencedor.nome)}</b>. Tente de novo! 🍀`
        mostrar(div_perdeu)
        roleta_area.classList.add('roleta-bloqueada')
        div_premio.textContent = '🔒 A roleta só gira quando o cavalo apostado vence!'
    }
}

// deixa a roleta pronta para uma nova corrida
function resetarRoleta() {
    clearTimeout(timerRoleta)
    roletaGirando = false
    roletaJaGirou = false
    btn_roleta.disabled = false
    mostrar(btn_roleta)
    // volta o disco para 0 grau sem animação
    roleta_disco.style.transition = 'none'
    roleta_disco.style.setProperty('--giro', '0deg')
    void roleta_disco.offsetWidth          // força o navegador a aplicar antes de religar a animação
    roleta_disco.style.transition = ''
    document.querySelectorAll('#roleta_disco .fatia').forEach(f => f.classList.remove('destaque'))
    div_premio.classList.remove('ganhou')
}

// Sorteia um ângulo (várias voltas), gira o disco com CSS e calcula o prêmio pelo ângulo final
function girarRoleta() {
    if (!acertouAposta) return                 // roleta travada
    if (roletaGirando || roletaJaGirou) return // só um giro por vitória

    roletaGirando = true
    btn_roleta.disabled = true
    div_premio.textContent = '🎡 Girando... torça!'
    sec_roleta.scrollIntoView({ behavior: 'smooth', block: 'center' })

    // ângulo aleatório entre 1000 e 2000 graus (várias voltas completas + um pedacinho)
    const graus = Number((1000 + Math.random() * 1000).toFixed(1))
    roleta_disco.style.setProperty('--giro', graus + 'deg')   // o CSS faz a animação

    // A seta fica fixa no topo. O disco girou "graus" no sentido horário, então
    // o ponto do disco que parou embaixo da seta estava a (360 - resto) graus do topo.
    const anguloFinal = graus % 360
    const anguloSobSeta = (360 - anguloFinal) % 360
    const indice = Math.floor(anguloSobSeta / GRAUS_POR_FATIA)

    // espera a animação terminar para revelar o prêmio
    timerRoleta = setTimeout(() => revelarPremio(indice), DURACAO_GIRO + 300)
}

function revelarPremio(indice) {
    roletaGirando = false
    roletaJaGirou = true
    esconder(btn_roleta)
    document.querySelectorAll('#roleta_disco .fatia')[indice].classList.add('destaque')
    div_premio.innerHTML = `🎉 Você ganhou: <b>${escapar(PREMIOS[indice])}</b>! 🎉`
    div_premio.classList.add('ganhou')
}

// ---------- 7. JOGAR DE NOVO ----------

// Limpa a tela da corrida anterior e volta para a aposta.
// Os cavalos cadastrados e as quantidades digitadas continuam; só a aposta precisa ser refeita.
function jogarDeNovo() {
    if (corridaEmAndamento || roletaGirando) return   // espera a roleta parar

    esconder(sec_podio)
    esconder(sec_roleta)
    esconder(pista)
    esconder(div_lider)
    esconder(btn_encerrar)
    resetarRoleta()

    document.querySelectorAll('input[name="aposta"]').forEach(r => r.checked = false)
    apostaId = null
    acertouAposta = false

    mostrarMensagem(div_msg2, 'Nova rodada! Faça sua aposta e dê a largada! 🚦', 'ok')
    el('sec_aposta').scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// ---------- ligando os botões ----------
btn_cadastrar.addEventListener('click', cadastrar)
btn_largada.addEventListener('click', iniciar)
btn_encerrar.addEventListener('click', encerrar)
btn_roleta.addEventListener('click', girarRoleta)
el('btn_jogar_dnv').addEventListener('click', jogarDeNovo)
ipt_nomeCavalo.addEventListener('keydown', e => { if (e.key === 'Enter') cadastrar() })
ipt_qtdCavalos.addEventListener('input', () => { if (!corridaEmAndamento) renderApostas() })

renderCadastrados()
renderApostas()