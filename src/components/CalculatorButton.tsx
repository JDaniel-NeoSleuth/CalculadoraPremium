import {Pressable, Text} from "react-native";
import "../../global.css"

// Definicao das propriedades aceitadas pelo componente
type  CalculatorButtonProps = {
    title: string;
    onPress: (valor: string) => void;
    variant?: "default" | "accent";
};

// Componente reutilizavel
export default function CalculatorButton(props: CalculatorButtonProps) {
    let buttonColor;

    if (props.variant === "accent") {
        buttonColor = "bg-amber-500";
    } else {
        buttonColor = "bg-blue-200";
    }




    return (
        <Pressable
            onPress={() => props.onPress(props.title)}
            className={`flex-1 rounded-xl items-center justify-center ${buttonColor}`}>
            <Text>{props.title}</Text>
        </Pressable>
    );
}