// Exercício 1 - Encontre o Triângulo
let inputCampoLadoX = document.querySelector("#inputCampoLadoX");
let inputCampoLadoY = document.querySelector("#inputCampoLadoY");
let inputCampoLadoZ = document.querySelector("#inputCampoLadoZ");
let buttonCalcularTriangulo = document.querySelector("#buttonCalcularTriangulo");
let campoH4ResultadoTriangulo = document.querySelector("#campoH4ResultadoTriangulo");

function encontTriangulo () {
    let LadoX = Number(inputCampoLadoX.value);
    let LadoY = Number(inputCampoLadoY.value);
    let LadoZ = Number(inputCampoLadoZ.value);

    if(LadoX <= 0 || LadoY <= 0 || LadoZ <= 0) {
        campoH4ResultadoTriangulo.textContent = "Informar três valores positivos";
        return;
    }else if(LadoX < LadoY + LadoZ && LadoY < LadoX + LadoZ && LadoZ < LadoX + LadoY){
        if(LadoX === LadoY && LadoY === LadoZ){
            campoH4ResultadoTriangulo.textContent = "Triângulo Equilátero - Todos os lados iguais";
        }else if(LadoX === LadoY || LadoX === LadoZ || LadoY === LadoZ){
            campoH4ResultadoTriangulo.textContent = "Triângulo Isósceles - Tem dois lados iguais";
        }else{
            campoH4ResultadoTriangulo.textContent = "Triângulo Escaleno - Todos os lados diferentes";
        }
    }else{
        campoH4ResultadoTriangulo.textContent = "Os valores não formam um triângulo";
    }
}

buttonCalcularTriangulo.onclick= function () {
        encontTriangulo();
}

// Exercício 2 - Calculadora IMC
let inputCampoPeso = document.querySelector("#inputCampoPeso");
let inputCampoAltura = document.querySelector("#inputCampoAltura");
let buttonCalcularIMC = document.querySelector("#buttonCalcularIMC");
let campoH4ResultadoIMC = document.querySelector("#campoH4ResultadoIMC");

function calcularIMC () {
    let peso = Number(inputCampoPeso.value);
    let altura = Number(inputCampoAltura.value);

    let imc = peso / ( altura * altura);

    if (imc < 18.5) {
        campoH4ResultadoIMC.innerHTML = "IMC:" + " " + imc.toFixed(2) + "<br>" + "Abaixo do Peso";
    }else if (imc >= 18.5 && imc <= 24.9 ) {
        campoH4ResultadoIMC.innerHTML = "IMC:" + " " + imc.toFixed(2) + "<br>" + "Peso Normal";
    }else if (imc >= 25 && imc <= 29.9 ) {
        campoH4ResultadoIMC.innerHTML = "IMC:" + " " + imc.toFixed(2) + "<br>" + "Sobrepeso";
    }else if (imc >= 30 && imc <= 34.9 ) {
        campoH4ResultadoIMC.innerHTML = "IMC:" + " " + imc.toFixed(2) + "<br>" + "Obesidade Grau 1";
    }else if (imc >= 35 && imc <= 39.9 ) {
        campoH4ResultadoIMC.innerHTML = "IMC:" + " " + imc.toFixed(2) + "<br>" + "Obesidade Grau 2";
    }else {
        campoH4ResultadoIMC.innerHTML = "IMC:" + " " + imc.toFixed(2) + "<br>" + "Obesidade Grau 3";
    }
}

buttonCalcularIMC.onclick= function () {
        calcularIMC();
}

// Exercício 3 - Calculadora de Impostos
let inputCampoAnoCarro = document.querySelector("#inputCampoAnoCarro");
let inputCampoValorCarro = document.querySelector("#inputCampoValorCarro");
let buttonCalcularImposto = document.querySelector("#buttonCalcularImposto");
let campoH4ResultadoImposto = document.querySelector("#campoH4ResultadoImposto");

function calcularImposto () {
    let anoCarro = Number(inputCampoAnoCarro.value);
    let valorCarro = Number(inputCampoValorCarro.value);

    if (anoCarro < 1990) {
        let imposto1 = valorCarro * 0.01

        campoH4ResultadoImposto.innerHTML = "Ano:" + anoCarro + "<br>" + "Valor Tabela:" + valorCarro + "<br>" + "Imposto a ser Pago: (Taxa 1%)" + " " + "R$" + imposto1;
    } else {
        let imposto2 = valorCarro * 0.015

        campoH4ResultadoImposto.innerHTML = "Ano:" + anoCarro + "<br>" + "Valor Tabela:" + valorCarro + "<br>" + "Imposto a ser Pago: (Taxa 1.5%)" + " " + "R$" + imposto2;
    }
}

buttonCalcularImposto.onclick=function () {
    calcularImposto();
}

// Exercício 4 - Calculadora de Salários
let inputCampoCodigoCargo = document.querySelector("#inputCampoCodigoCargo");
let inputCampoSalarioAtual = document.querySelector("#inputCampoSalarioAtual");
let buttonCalcularAumento = document.querySelector("#buttonCalcularAumento");
let campoH4ResultadoAumento = document.querySelector("#campoH4ResultadoAumento");

function calcularAumento () {
    let codigo = Number(inputCampoCodigoCargo.value);
    let salario = Number(inputCampoSalarioAtual.value);

    if (codigo === 101) {
        let aumentoGerente = (salario * 0.10) + salario
        let diferençaGerente = aumentoGerente - salario

        campoH4ResultadoAumento.innerHTML = "Cargo:" + "Gerente" + "<br>" + "Salário Antigo:" + "R$" + salario + "<br>" + "Salário Novo:" + "R$" + aumentoGerente + "<br>" + "Diferença (R$):" + "R$" + diferençaGerente + "<br>" + "Aumento (%): 10%";
    } else if (codigo === 102) {
        let aumentoEngenheiro = (salario * 0.20) + salario
        let diferençaEngenheiro = aumentoEngenheiro - salario

        campoH4ResultadoAumento.innerHTML = "Cargo:" + "Engenheiro" + "<br>" + "Salário Antigo:" + "R$" + salario + "<br>" + "Salário Novo:" + "R$" + aumentoEngenheiro + "<br>" + "Diferença (R$):" + "R$" + diferençaEngenheiro + "<br>" + "Aumento (%): 20%";
    } else if (codigo === 103) {
        let aumentoTecnico = (salario * 0.30) + salario
        let diferençaTecnico = aumentoTecnico - salario

        campoH4ResultadoAumento.innerHTML = "Cargo:" + "Técnico" + "<br>" + "Salário Antigo:" + "R$" + salario + "<br>" + "Salário Novo:" + "R$" + aumentoTecnico + "<br>" + "Diferença (R$):" + "R$" + diferençaTecnico + "<br>" + "Aumento (%): 30%";
    } else {
        let aumentoDiversos = (salario * 0.40) + salario
        let diferençaDiversos = aumentoDiversos - salario

        campoH4ResultadoAumento.innerHTML = "Cargo:" + "Outro" + "<br>" + "Salário Antigo:" + "R$" + salario + "<br>" + "Salário Novo:" + "R$" + aumentoDiversos + "<br>" + "Diferença (R$):" + "R$" + diferençaDiversos + "<br>" + "Aumento (%): 40%";
    }
}

buttonCalcularAumento.onclick=function () {
    calcularAumento();
}

// Exercício 5 - Calculadora de Crédito Bancário
let inputCampoSaldoMedio = document.querySelector("#inputCampoSaldoMedio");
let buttonCalcularCredito = document.querySelector("#buttonCalcularCredito");
let campoH4ResultadoCredito = document.querySelector("#campoH4ResultadoCredito");

function calcularCredito () {
    let saldoMedio = Number(inputCampoSaldoMedio.value);
    let percentual = 0;

    if (saldoMedio >= 0 && saldoMedio <= 200) {
        percentual = 0;
    } else if (saldoMedio >= 201 && saldoMedio <= 400) {
        percentual = 0.20;
    } else if (saldoMedio >= 401 && saldoMedio <= 600) {
        percentual = 0.30;
    } else {
        percentual = 0.40;
    }

    let valorCredito = saldoMedio * percentual;

    campoH4ResultadoCredito.innerHTML = "Saldo Médio: R$" + saldoMedio.toFixed(2) + "<br>" + "Valor do Crédito: R$" + valorCredito.toFixed(2);
}

buttonCalcularCredito.onclick = function () {
    calcularCredito();
}

// Exercício 6 - Lanchonete
let inputCampoCodigoItem = document.querySelector("#inputCampoCodigoItem");
let inputCampoQuantidadeItem = document.querySelector("#inputCampoQuantidadeItem");
let buttonCalcularLanche = document.querySelector("#buttonCalcularLanche");
let campoH4ResultadoLanche = document.querySelector("#campoH4ResultadoLanche");

function calcularLanche () {
    let codigo = Number(inputCampoCodigoItem.value);
    let quantidade = Number(inputCampoQuantidadeItem.value);
    let nomeProduto = "";
    let preco = 0;

    if (codigo === 1) {
        nomeProduto = "Cachorro Quente";
        preco = 11.00;
    } else if (codigo === 2) {
        nomeProduto = "Bauru";
        preco = 8.50;
    } else if (codigo === 3) {
        nomeProduto = "Misto Quente";
        preco = 8.00;
    } else if (codigo === 4) {
        nomeProduto = "Hamburger";
        preco = 9.00;
    } else if (codigo === 5) {
        nomeProduto = "Cheeseburger";
        preco = 10.00;
    } else if (codigo === 6) {
        nomeProduto = "Refrigerante";
        preco = 4.50;
    } else {
        campoH4ResultadoLanche.textContent = "Código inválido";
        return;
    }

    let valorTotal = preco * quantidade;

    campoH4ResultadoLanche.innerHTML = "Produto: " + nomeProduto + "<br>" + "Preço Unitário: R$" + preco.toFixed(2) + "<br>" + "Quantidade: " + quantidade + "<br>" + "Valor Total: R$" + valorTotal.toFixed(2);
}

buttonCalcularLanche.onclick = function () {
    calcularLanche();
}

// Exercício 7 - Sistema de Vendas
let inputCampoPrecoEtiqueta = document.querySelector("#inputCampoPrecoEtiqueta");
let inputCampoCondicaoPagamento = document.querySelector("#inputCampoCondicaoPagamento");
let buttonCalcularVenda = document.querySelector("#buttonCalcularVenda");
let campoH4ResultadoVenda = document.querySelector("#campoH4ResultadoVenda");

function calcularVenda () {
    let precoEtiqueta = Number(inputCampoPrecoEtiqueta.value);
    let condicao = inputCampoCondicaoPagamento.value;

    if (condicao === "a") {
        let valorFinal = precoEtiqueta - (precoEtiqueta * 0.10);

        campoH4ResultadoVenda.innerHTML = "Condição: À vista (dinheiro/cheque)" + "<br>" + "Desconto: 10%" + "<br>" + "Valor a Pagar: R$" + valorFinal.toFixed(2);
    } else if (condicao === "b") {
        let valorFinal = precoEtiqueta - (precoEtiqueta * 0.15);

        campoH4ResultadoVenda.innerHTML = "Condição: À vista (cartão de crédito)" + "<br>" + "Desconto: 15%" + "<br>" + "Valor a Pagar: R$" + valorFinal.toFixed(2);
    } else if (condicao === "c") {
        let valorParcela = precoEtiqueta / 2;

        campoH4ResultadoVenda.innerHTML = "Condição: Duas vezes sem juros" + "<br>" + "Valor Total: R$" + precoEtiqueta.toFixed(2) + "<br>" + "Valor de cada Parcela: R$" + valorParcela.toFixed(2);
    } else if (condicao === "d") {
        let valorFinal = precoEtiqueta + (precoEtiqueta * 0.10);
        let valorParcela = valorFinal / 2;

        campoH4ResultadoVenda.innerHTML = "Condição: Duas vezes com juros de 10%" + "<br>" + "Valor Total: R$" + valorFinal.toFixed(2) + "<br>" + "Valor de cada Parcela: R$" + valorParcela.toFixed(2);
    } else {
        campoH4ResultadoVenda.textContent = "Condição de pagamento inválida";
    }
}

buttonCalcularVenda.onclick = function () {
    calcularVenda();
}

// Exercício 8 - Sistema de Pagamentos
let inputCampoNivelProfessor = document.querySelector("#inputCampoNivelProfessor");
let inputCampoQtdAula = document.querySelector("#inputCampoQtdAula");
let buttonCalcularSalario = document.querySelector("#buttonCalcularSalario");
let campoH4ResultadoSalario = document.querySelector("#campoH4ResultadoSalario");

function calcularSalario () {
    let nivel = Number(inputCampoNivelProfessor.value);
    let qtdAula = Number(inputCampoQtdAula.value);
    let valorHoraAula = 0;

    if (nivel === 1) {
        valorHoraAula = 12.00;
    } else if (nivel === 2) {
        valorHoraAula = 17.00;
    } else if (nivel === 3) {
        valorHoraAula = 25.00;
    } else {
        campoH4ResultadoSalario.textContent = "Nível inválido";
        return;
    }

    let salario = valorHoraAula * qtdAula * 4.5;

    campoH4ResultadoSalario.innerHTML = "Nível do Professor: " + nivel + "<br>" + "Valor Hora/Aula: R$" + valorHoraAula.toFixed(2) + "<br>" + "Quantidade de Horas/Aula na Semana: " + qtdAula + "<br>" + "Salário: R$" + salario.toFixed(2);
}

buttonCalcularSalario.onclick = function () {
    calcularSalario();
}
