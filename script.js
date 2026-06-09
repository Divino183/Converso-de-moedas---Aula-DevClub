// variáveis para pegar os elementos do DOM
const convertButton = document.querySelector('.convert-button'); // pega o botão de converter
const convertTo = document.querySelector('#convert-to'); // pega o select de moeda para converter
const convertFrom = document.querySelector('#convert-from'); // pega o select de moeda de origem

// função para converter o valor digitado no input para a moeda selecionada no select
function convertCurrency() {
    const inputValue = document.querySelector('.input-value').value; // pega o valor digitado no input
    const convertValue = document.querySelector('#convert-value'); // pega o elemento onde será exibido o valor convertido
    const convertedValue = document.querySelector('#converted-value'); // pega o elemento onde será exibido o valor convertido

    const rates = {  // Taxas de câmbio em relação ao Real Brasileiro
        dolar: 5.25,
        euro: 5.90,
        libra: 6.80,
        bitcoin: 250000,
        real: 1
    }

    const inputValue = Number(document.querySelector('.input-value').value);  // Valor digitado pelo usuário

    const valueInReal = inputValue * rates[convertFrom.value]; // Converte o valor de entrada para Real Brasileiro usando a taxa de câmbio do "convertFrom"
    const valueConversion = valueInReal / rates[convertTo.value]; // Converte o valor em Real Brasileiro para a moeda de destino usando a taxa de câmbio do "convertTo"

    if (convertTo.value == 'dolar') {  // verifica se a moeda selecionada para converter é o dólar
        convertedValue.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(valueConversion); // formata o valor convertido para o formato de moeda americana
    }

    if (convertTo.value == 'euro') {  // verifica se a moeda selecionada é o euro
        convertedValue.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(valueConversion); // formata o valor convertido para o formato de moeda europeia
    }

    if (convertTo.value == 'libra') {  // verifica se a moeda selecionada é a libra
        convertedValue.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(valueConversion); // formata o valor convertido para o formato de moeda britânica
    }

    if (convertTo.value == 'bitcoin') {  // verifica se a moeda selecionada é o bitcoin
        convertedValue.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'BTC'
        }).format(valueConversion); // formata o valor convertido para o formato de moeda de bitcoin
    }

    if (convertTo.value == 'real') {  // verifica se a moeda selecionada é o real
        convertedValue.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valueConversion); // formata o valor convertido para o formato de moeda brasileira
    }

    
    convertValue.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(inputValue);  // formata o valor digitado para o formato de moeda brasileira

}

function changeCurrency() {
    const changeName = document.querySelector('#change-name'); // pega o elemento onde será exibido o nome da moeda convertida
    const currencyImage = document.querySelector('.currency-image'); // pega o elemento onde será exibida a imagem da moeda convertida
    
    if (convertTo.value == 'dolar') { // verifica se a moeda selecionada para converter é o dólar
        changeName.innerHTML = 'Dólar Americano';
        currencyImage.src = './assets/dolar.png'; // atualiza a imagem para o dólar
    }

    if (convertTo.value == 'euro') { // verifica se a moeda selecionada para converter é o euro
        changeName.innerHTML = 'Euro';
        currencyImage.src = './assets/euro.png'; // atualiza a imagem para o euro
    }

    if (convertTo.value == 'libra') { // verifica se a moeda selecionada para converter é a libra
        changeName.innerHTML = 'Libra';
        currencyImage.src = './assets/libra.png'; // atualiza a imagem para a libra
    }

    if (convertTo.value == 'bitcoin') { // verifica se a moeda selecionada para converter é o bitcoin
        changeName.innerHTML = 'Bitcoin';  // atualiza o nome da moeda convertida para bitcoin
        currencyImage.src = './assets/bitcoin.png'; // atualiza a imagem para o bitcoin
    }

    if (convertTo.value == 'real') { // verifica se a moeda selecionada para converter é o real
        changeName.innerHTML = 'Real Brasileiro';  // atualiza o nome da moeda convertida para real
        currencyImage.src = './assets/real.png'; // atualiza a imagem para o real
    }

    convertCurrency(); // chama a função de converter a moeda para atualizar o valor convertido de acordo com a nova seleção

} // função para mudar a imagem e o nome da moeda convertida de acordo com a seleção do select

function changeConvertFrom() {
    const firstName = document.querySelector('#first-name'); // pega o elemento onde será exibido o nome da moeda de origem
    const firstImage = document.querySelector('.first-image'); // pega o elemento onde será exibida a imagem da moeda de origem

     if (convertFrom.value == 'dolar') { // verifica se a moeda selecionada para converter é o dólar
        firstName.innerHTML = 'Dólar Americano';
        firstImage.src = './assets/dolar.png'; // atualiza a imagem para o dólar
    }

    if (convertFrom.value == 'euro') { // verifica se a moeda selecionada para converter é o euro
        firstName.innerHTML = 'Euro';
        firstImage.src = './assets/euro.png'; // atualiza a imagem para o euro
    }

    if (convertFrom.value == 'libra') { // verifica se a moeda selecionada para converter é a libra
        firstName.innerHTML = 'Libra';
        firstImage.src = './assets/libra.png'; // atualiza a imagem para a libra
    }

    if (convertFrom.value == 'bitcoin') { // verifica se a moeda selecionada para converter é o bitcoin
        firstName.innerHTML = 'Bitcoin';  // atualiza o nome da moeda convertida para bitcoin
        firstImage.src = './assets/bitcoin.png'; // atualiza a imagem para o bitcoin
    }

    if (convertFrom.value == 'real') { // verifica se a moeda selecionada para converter é o real
        firstName.innerHTML = 'Real Brasileiro';  // atualiza o nome da moeda convertida para real
        firstImage.src = './assets/real.png'; // atualiza a imagem para o real
    }

    convertCurrency();
}
convertFrom.addEventListener('change', changeConvertFrom) // adiciona um evento de mudança ao select de moeda de origem, que atualiza a imagem e o nome da moeda convertida quando a seleção for alterada
convertTo.addEventListener('change', changeCurrency) // adiciona um evento de mudança ao select de moeda, que atualiza a imagem e o nome da moeda convertida quando a seleção for alterada
convertButton.addEventListener('click', convertCurrency) // adiciona um evento de clique ao botão de converter, que chama a função convertCurrency quando clicado