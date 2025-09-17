function sortear(){ 
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);

    let listaDeNumerosSorteados = [];
    let numero;
    
    if(de > ate){
        alert("O número inicial não pode ser maior que o numero final")
    }else if (quantidade > ate - de + 1){
        alert("A quantidade deve ser menor que o intervalo do sorteio")
    } else{

        for (let i = 0; i < quantidade; i++) {
            numero = obterNumeros(de, ate);
            
            while (listaDeNumerosSorteados.includes(numero)) {
                numero = obterNumeros(de, ate);
            }
            
            listaDeNumerosSorteados.push(numero);
            resultado ("resultado", `<label class="texto__paragrafo">Números sorteados:  ${listaDeNumerosSorteados}</label>`);
            alterarBotao();
        
    }
}
}
function obterNumeros(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
    
}

function resultado(tag, texto){
    let campo = document.getElementById(tag);
    campo.innerHTML = texto;

}

function reiniciar(){
    document.getElementById("quantidade").value = "";
    document.getElementById("de").value = "";
    document.getElementById("ate").value = "";
    document.getElementById("resultado").innerHTML = `<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>`
    alterarBotao();
}

function alterarBotao(){
    let botao = document.getElementById("btn-reiniciar");
    if(botao.classList.contains("container__botao-desabilitado")){
        botao.classList.remove("container__botao-desabilitado");
        botao.classList.add("container__botao");
    }else { 
        botao.classList.remove("container__botao");
        botao.classList.add("container__botao-desabilitado");

    }

}