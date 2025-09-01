let amigoLista = [];


function adicionarAmigo(){

let nomeAmigo = document.getElementById('amigo').value;

    if (nomeAmigo === ""){
        alert ('Por Gentileza, inserir o nome do seu amigo!!');
        return;
        
    }

    if(amigoLista.includes(nomeAmigo)){
        alert("Esse amigo já foi adicionado!");
        return;
    }

    amigoLista.push(nomeAmigo);

    //atualizar a lista na tela 

    atualizarLista();

    //Vai limpar o input 
    document.getElementById('amigo').value = '';
    document.getElementById ('amigo').focus();

 }
 
    //função para atualizar a tela 
    function atualizarLista(){
    let lista = document.getElementById('listaAmigos');
        
        lista.innerHTML = "";

    //percorre o array pelo laço for e recria as listas    
       for(let i = 0; i < amigoLista.length; i++){
        let item = document.createElement('li');
        item.textContent = amigoLista[i];
        lista.appendChild(item);

    } 
}
    //vamos sortear um amigo 

    function sortearAmigo(){
        //ve se existem amigos no array 
        if (amigoLista.length === 0){
            alert("não existem amigos para sortear!!");
            return; 
        }

        let indiceAleatorio = Math.floor(Math.random()* amigoLista.length);
        
        //nome do sorteado

        let amigoSorteado = amigoLista[indiceAleatorio];

        //mostrar no html 
        let resultado = document.getElementById("resultado");
        resultado.innerHTML = `<li>Amigo secreto sorteado: ${amigoSorteado}</li>`;


    }



        console.log(amigoLista);
