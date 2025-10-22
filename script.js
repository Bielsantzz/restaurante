// para funcionar no hmtl preciso
/*
1) pegar os elementos selecionados ou inseridos pelo meu usuario
2) identificar quais pontos de ligação do scripts para o html, usando os IDs para fazer essa ligação
3) exibir a resposta final para o meu usuario
parse int: eu pego o valor e converto para int

*/

function calculartotal(){
    //getElementById, varre o html em busca de algum elemento que tenha esse nome
    let precoprato = parseInt(document.getElementById('prato').value);
    //Vou pegar o valor atribuido ao campo de quantidade
    let quantidade = parseInt(document.getElementById('quantidade').value);

    if(precoprato == 0){
        document.getElementById ('resultado').textContent = 'selecione um prato';
    }
    else if (quantidade <= 0 || isNaN(quantidade)) {
        document.getElementById ('resultado').textContent = 'Quantidade invalida';        }
    
    else{
        let total = precoprato * quantidade;
        
        document.getElementById ('resultado').textContent = 'total a pagar é: ' + total.toFixed(2);
        
    
    }
        

}

