import CalculatorButton from "@/components/CalculatorButton";
import {View} from 'react-native';

type CalculatorKeypadProps = {
    onClear: () => void;
    onCalculate: () => void;
    onKeyPress: (valor: string) => void;
};

export default function CalculatorKeypad(props: CalculatorKeypadProps) {
    return (
        <View className="flex-1 flex-row rounded-xl gap-2">

            {/* Grade de Numeros */}
            <View className="flex-[3] gap-2">
                <View className="flex-1 flex-row gap-2"> {/*linha 1 */}
                    <CalculatorButton
                        title="7"
                        onPress={props.onKeyPress}
                        variant="default"
                    />
                    <CalculatorButton
                        title="8"
                        onPress={props.onKeyPress}
                        variant="default"
                    />
                    <CalculatorButton
                        title="9"
                        onPress={props.onKeyPress}
                        variant="default"
                    />
                </View>

                <View className="flex-1 flex-row gap-2">  {/*linha 2 */}

                    <CalculatorButton
                        title="4"
                        onPress={props.onKeyPress}
                        variant="default"
                    />

                    <CalculatorButton
                        title="5"
                        onPress={props.onKeyPress}
                        variant="default"
                    />

                    <CalculatorButton
                        title="6"
                        onPress={props.onKeyPress}
                        variant="default"
                    />

                </View>

                <View className="flex-1 flex-row gap-2">  {/*linha 1 */}
                    <CalculatorButton
                        title="1"
                        onPress={props.onKeyPress}
                        variant="default"
                    />

                    <CalculatorButton
                        title="2"
                        onPress={props.onKeyPress}
                        variant="default"
                    />

                    <CalculatorButton
                        title="3"
                        onPress={props.onKeyPress}
                        variant="default"
                    />
                </View>

                <View className="flex-1 flex-row gap-2"> {/*linha 4 */}
                    <CalculatorButton
                        title="C"
                        onPress={props.onClear}
                        variant="default"
                    />

                    <CalculatorButton
                        title="0"
                        onPress={props.onKeyPress}
                        variant="default"
                    />

                    <CalculatorButton
                        title="="
                        onPress={props.onCalculate}
                        variant="accent"
                    />
                </View>
            </View>

            {/* Coluna de Operadores */}
            <View className="flex-[1] gap-2">
                <CalculatorButton
                    title="/"
                    onPress={props.onKeyPress}
                    variant="accent"
                />
                <CalculatorButton
                    title="*"
                    onPress={props.onKeyPress}
                    variant="accent"
                />
                <CalculatorButton
                    title="-"
                    onPress={props.onKeyPress}
                    variant="accent"
                />
                <CalculatorButton
                    title="+"
                    onPress={props.onKeyPress}
                    variant="accent"
                />
            </View>


        </View>
    );
}