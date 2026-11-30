{/* Um Botao Simples que contem um Title e uma Funcao Arrow Function ()=>{funcao} Declara que QUANDO PRESIONADO (onPress) devera ordenar a variable display ser 5 (setDisplay=("5") */}
<Button
    title="BOTAO 1"
    onPress={() => {
        setDisplay(display+"1");
    }}
/>

{/* Um Botao Simples que contem um Title e uma Funcao Arrow Function ()=>{funcao} Declara que QUANDO PRESIONADO (onPress) devera ordenar a variable display ser 8 (setDisplay=("8") */}
<Button
    title="BOTAO 2"
    onPress={() => {
        setDisplay(display+"2");
    }}
/>

<Button
    title="BOTAO 3"
    onPress={() => {
        setDisplay(display+"3");
    }}
/>

<Button
    title="BOTAO 4"
    onPress={() => {
        setDisplay(display+"4");
    }}
/>

<Button
    title="BOTAO 5"
    onPress={() => {
        setDisplay(display+"5");
    }}
/>

<Button
    title="BOTAO Soma"
    onPress={() => {
        setDisplay(display+"+");
    }}
/>

<Button
    title="BOTAO Resta"
    onPress={() => {
        setDisplay(display+"-");
    }}
/>


<Button
    title="Limpar Display"
    onPress={() => {
        setDisplay("0");
    }}
/>

<Button
    title="Calcular"
    onPress={() => {
        calcular();
    }}
/>