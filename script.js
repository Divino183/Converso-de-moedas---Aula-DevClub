// variáveis para pegar os elementos do DOM
const covertButton = document.querySelector('.convert-button'); // pega o botão de converter
const convertTo = document.querySelector('#convert-to'); // pega o select de moeda para converter

// função para converter o valor digitado no input para a moeda selecionada no select
function convertCurrency() {
    const inputValue = document.querySelector('.input-value').value; // pega o valor digitado no input
    const convertValue = document.querySelector('#convert-value'); // pega o elemento onde será exibido o valor convertido
    const convertedValue = document.querySelector('#converted-value'); // pega o elemento onde será exibido o valor convertido

    const dolarToday = 5.19; // valor do dólar hoje, pode ser atualizado manualmente ou buscado de uma API
    const euroToday = 5.50; // valor do euro hoje, pode ser atualizado manualmente ou buscado de uma API

    if (convertTo.value === 'dolar') {  // verifica se a moeda selecionada para converter é o dólar
        convertedValue.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(valueConversion = inputValue / dolarToday); // formata o valor convertido para o formato de moeda americana
    }

    if (convertTo.value === 'euro') {  // verifica se a moeda selecionada é o euro
        convertedValue.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(valueConversion = inputValue / euroToday); // formata o valor convertido para o formato de moeda europeia
    }

    convertValue.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(inputValue);  // formata o valor digitado para o formato de moeda brasileira

}

function changeCurrency() {
    const changeName = document.querySelector('#change-name'); // pega o elemento onde será exibido o nome da moeda convertida
    const currencyImage = document.querySelector('.currency-image'); // pega o elemento onde será exibida a imagem da moeda convertida

    if (convertTo.value === 'dolar') { // verifica se a moeda selecionada para converter é o dólar
        changeName.innerHTML = 'Dólar Americano';
        currencyImage.src = './assets/dolar.png'; // atualiza a imagem para o dólar
    }

    if (convertTo.value === 'euro') { // verifica se a moeda selecionada para converter é o euro
        changeName.innerHTML = 'Euro';
        currencyImage.src = './assets/euro.png'; // atualiza a imagem para o euro
    }

    convertCurrency(); // chama a função de converter a moeda para atualizar o valor convertido de acordo com a nova seleção

}// função para mudar a imagem e o nome da moeda convertida de acordo com a seleção do select

convertTo.addEventListener('change', changeCurrency) // adiciona um evento de mudança ao select de moeda, que atualiza a imagem e o nome da moeda convertida quando a seleção for alterada
covertButton.addEventListener('click', convertCurrency) // adiciona um evento de clique ao botão de converter, que chama a função convertCurrency quando clicado