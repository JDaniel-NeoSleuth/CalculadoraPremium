import "../../global.css"
import {Button, Text, View} from "react-native"; /* Importa COMPONENTES utilizados neste arquivo */
import {useState} from "react"; /* Importa a funcionalidad de usar a logica dos botoes quando presionados */
import CalculatorKeypad  from "../components/CalculatorKeypad"

export default function App() {
    const [display, setDisplay] = useState("0"); /* NOTA: cosntantes que representam a logica do aplicativo deverao ser declaradas fora do return(), pois no return devera existir apenas codigo JSX, ouseja os componentes que renderizam o aplicativo */
    const limpar = () => {
        setDisplay("0");
    };

    const adicionarValor = (valor: string) => {
        setDisplay(display + valor);
    };

/*
    Funcionalidade	Situação

[Estagio V0.3.0]:
1. Entrada de números                   -> Implementada
2. Soma                                 -> Implementada
3. Subtração	                        -> Implementada
4. Multiplicação	                    -> Implementada
5. Divisão          	                -> implementada
6. Identificação dos quatro operadores  -> Implementada

[Estagio V0.4.0]:
7. Divisão por zero	                    -> Pendente
8. Substituição do zero inicial	        -> Pendente
9. Resultado inválido	                -> Pendente
10.Limpeza do display	                -> Implementada
11.Atualização do display após cálculo  -> Implementada

// Crear regra if display === 0 then setDisplay("#")"

*/

    /* Nota: Sem regras ainda sujeito a erros!                */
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

    /* Funcao com Logica de identificacao de operador (ex. identificar quando e soma e quando e resta e retornar o valor correspondente) */
    const acharOperador = () => {
        let operador;

        if (display.indexOf("+")>-1) {
            operador = "+";
        }

        else if (display.indexOf("-")>-1) {
            operador = "-";
        }

        else if (display.indexOf("*")>-1) {
            operador = "*";
        }

        else if (display.indexOf("/")>-1) {
            operador = "/";
        }

        else {
            operador = null;
        }

        return operador;
    };







    return (
        <View className="flex-1  bg-white">
            <Text className="text-xl font-bold text-blue-500">
                Essa aqui é uma Calculadora
            </Text>

            {/* Componente texto que renderiza uma variable {Display} */}
            <Text>{display}</Text>


            <CalculatorKeypad
                onClear={limpar}
                onCalculate={calcular}
                onKeyPress={adicionarValor}
            />



        </View>
    );
};
