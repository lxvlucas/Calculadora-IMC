function calcularIMC(peso, altura) {
    const imc = peso/(altura**2);
    return imc.toFixed(2);
}

function classificacao(imc) {
    if (imc >= 40) {
        return ('Obesidade grau 3');
    } else if (imc >= 35) {
        return ('Obesidade grau 2');
    } else if (imc >= 30) {
        return ('Obesidade grau 1');
    } else if (imc >= 25) {
        return ('Sobrepeso');
    } else if (imc >= 18.5) {
        return ('Peso normal');
    } else {
        return ('Abaixo do peso');
    };
}


function setResultado(msg, valido) {
    const resultado = document.querySelector('.resultadoDiv');
    resultado.innerHTML = '';
    const p = document.createElement('p');

    if (valido) {
        p.classList.add('resultado');
    } else {
        p.classList.add('erro');
    }
    
    p.innerHTML = msg;
    resultado.appendChild(p);
}

const form = document.querySelector('#form');

addEventListener('submit', function (e) {
    e.preventDefault();
    const peso = Number(form.querySelector('#peso').value);
    const altura = Number(form.querySelector('#altura').value)/100;
    const imc = calcularIMC(peso, altura);
    const setClassificacao = classificacao(imc);
    
    if (!peso) {
        setResultado('Insira um peso válido.', false);
    } else if (!altura) {
        setResultado('Insira uma altura válida.', false);
    } else {
        setResultado(`Seu IMC é ${imc} (${setClassificacao})`, true);
    };
})