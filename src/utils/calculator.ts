const calcular = () => {
    const operacao01 = acharOperador();
    const posicaoOperador = display.indexOf(operacao01);

    const PrimeiroNum = Number(display.slice(0, posicaoOperador));
    const SegundoNum = Number(display.slice(posicaoOperador+1));

    let ResultadoDaOperacao;

    if (operacao01 === "+") {
        ResultadoDaOperacao = PrimeiroNum + SegundoNum;
    } else if (operacao01 === "-") {
        ResultadoDaOperacao = PrimeiroNum - SegundoNum;
    } else if (operacao01 === "*") {
        ResultadoDaOperacao = PrimeiroNum * SegundoNum;
    } else if (operacao01 === "/") {
        ResultadoDaOperacao = PrimeiroNum / SegundoNum;
    }

    setDisplay(String(ResultadoDaOperacao));
};