import CalculatorButton from "@/components/CalculatorButton";
import { View } from 'react-native';

type CalculatorKeypadProps = {
        onClear: () => void;
        onCalculate: () => void;
        onKeyPress: (valor: string) => void;
};

export default function CalculatorKeypad(props: CalculatorKeypadProps) {
    return (
        <View>
            <CalculatorButton
                title="1"
                onPress={props.onKeyPress}
            />

            <CalculatorButton
                title="2"
                onPress={props.onKeyPress}
            />

            <CalculatorButton
                title="3"
                onPress={props.onKeyPress}
            />

            <CalculatorButton
                title="4"
                onPress={props.onKeyPress}
            />

            <CalculatorButton
                title="5"
                onPress={props.onKeyPress}
            />

            <CalculatorButton
                title="6"
                onPress={props.onKeyPress}
            />

            <CalculatorButton
                title="7"
                onPress={props.onKeyPress}
            />

            <CalculatorButton
                title="8"
                onPress={props.onKeyPress}
            />

            <CalculatorButton
                title="9"
                onPress={props.onKeyPress}
            />

            <CalculatorButton
                title="0"
                onPress={props.onKeyPress}
            />


            <CalculatorButton
                title="+"
                onPress={props.onKeyPress}
            />

            <CalculatorButton
                title="-"
                onPress={props.onKeyPress}
            />

            <CalculatorButton
                title="*"
                onPress={props.onKeyPress}
            />

            <CalculatorButton
                title="/"
                onPress={props.onKeyPress}
            />


                <CalculatorButton
                    title="Clear"
                    onPress={props.onClear}
                />

                <CalculatorButton
                    title="Calcuar"
                    onPress={props.onCalculate}
                />

        </View>
    );
}