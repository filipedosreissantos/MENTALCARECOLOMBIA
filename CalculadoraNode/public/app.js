let displayAtual = '0';
let primeiroNumero = null;
let operadorAtual = null;
let esperandoSegundoNumero = false;

const display = document.getElementById('display');
const expression = document.getElementById('expression');

function atualizarDisplay() {
    display.textContent = displayAtual;
    display.classList.remove('animate');
    void display.offsetWidth;
    display.classList.add('animate');

    if (displayAtual.length > 10) {
        display.style.fontSize = '28px';
    } else {
        display.style.fontSize = '42px';
    }
}

function digito(num) {
    if (esperandoSegundoNumero) {
        displayAtual = num;
        esperandoSegundoNumero = false;
    } else {
        displayAtual = displayAtual === '0' ? num : displayAtual + num;
    }
    atualizarDisplay();
}

function ponto() {
    if (esperandoSegundoNumero) {
        displayAtual = '0.';
        esperandoSegundoNumero = false;
        atualizarDisplay();
        return;
    }
    if (!displayAtual.includes('.')) {
        displayAtual += '.';
        atualizarDisplay();
    }
}

function operacao(op) {
    const valorAtual = parseFloat(displayAtual);

    if (primeiroNumero !== null && !esperandoSegundoNumero) {
        calcular();
    }

    primeiroNumero = parseFloat(displayAtual);
    operadorAtual = op;
    esperandoSegundoNumero = true;

    const simbolos = { '+': '+', '-': '−', '*': '×', '/': '÷' };
    expression.textContent = `${formatarNumero(primeiroNumero)} ${simbolos[op]}`;

    document.querySelectorAll('.btn.op').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
}

function calcular() {
    if (operadorAtual === null || primeiroNumero === null) return;

    const segundoNumero = parseFloat(displayAtual);
    const simbolos = { '+': '+', '-': '−', '*': '×', '/': '÷' };
    expression.textContent = `${formatarNumero(primeiroNumero)} ${simbolos[operadorAtual]} ${formatarNumero(segundoNumero)} =`;

    fetch('/calcular', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            num1: primeiroNumero,
            num2: segundoNumero,
            operacao: operadorAtual
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.erro) {
            displayAtual = 'Erro';
        } else {
            displayAtual = formatarNumero(data.resultado);
        }
        atualizarDisplay();
        primeiroNumero = parseFloat(displayAtual);
        operadorAtual = null;
        esperandoSegundoNumero = true;
    })
    .catch(() => {
        displayAtual = 'Erro';
        atualizarDisplay();
    });

    document.querySelectorAll('.btn.op').forEach(b => b.classList.remove('active'));
}

function limpar() {
    displayAtual = '0';
    primeiroNumero = null;
    operadorAtual = null;
    esperandoSegundoNumero = false;
    expression.textContent = '';
    atualizarDisplay();
    document.querySelectorAll('.btn.op').forEach(b => b.classList.remove('active'));
}

function apagar() {
    if (displayAtual.length > 1) {
        displayAtual = displayAtual.slice(0, -1);
    } else {
        displayAtual = '0';
    }
    atualizarDisplay();
}

function porcentagem() {
    displayAtual = String(parseFloat(displayAtual) / 100);
    atualizarDisplay();
}

function formatarNumero(num) {
    if (Number.isInteger(num) && Math.abs(num) < 1e15) {
        return num.toString();
    }
    const str = parseFloat(num.toPrecision(12)).toString();
    return str.length > 14 ? parseFloat(num).toExponential(4) : str;
}

// Suporte ao teclado
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') digito(e.key);
    else if (e.key === '.') ponto();
    else if (e.key === '+') operacao('+');
    else if (e.key === '-') operacao('-');
    else if (e.key === '*') operacao('*');
    else if (e.key === '/') { e.preventDefault(); operacao('/'); }
    else if (e.key === 'Enter' || e.key === '=') calcular();
    else if (e.key === 'Escape') limpar();
    else if (e.key === 'Backspace') apagar();
});
