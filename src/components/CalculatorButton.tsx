import {Button} from "react-native";

// Definicao das propriedades aceitadas pelo componente
type  CalculatorButtonProps = {
    title: string;
    onPress: (valor: string) => void;
};

// Componente reutilizavel
export default function CalculatorButton(props: CalculatorButtonProps) {
    return (
        <Button
            title={props.title}
            onPress={() => props.onPress(props.title)}
        />
    );
}