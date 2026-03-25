const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.post('/calcular', (req, res) => {
    const { num1, num2, operacao } = req.body;

    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
        return res.status(400).json({ erro: 'Números inválidos' });
    }

    let resultado;
    switch (operacao) {
        case '+': resultado = a + b; break;
        case '-': resultado = a - b; break;
        case '*': resultado = a * b; break;
        case '/':
            if (b === 0) return res.status(400).json({ erro: 'Divisão por zero' });
            resultado = a / b;
            break;
        default:
            return res.status(400).json({ erro: 'Operação inválida' });
    }

    res.json({ resultado });
});

app.listen(PORT, () => {
    console.log(`Calculadora rodando em http://localhost:${PORT}`);
});
