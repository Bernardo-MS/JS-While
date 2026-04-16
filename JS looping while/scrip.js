//Exercicio 1
// let contador = 0

// while(contador < 5){
//     console.log('Estudando JavaScript' + (contador +1));
//     contador = contador += 1
// }
// console.log('Fim da repetição')

//teste1
// let comando = "Continuar";
// console.log("Sistema de repetição ativo. Comando é 'Sair' para terminar.");

// while (comando !== 'Sair'){
//     console.log('Executando tarefa...');
//     if (Math.random() > 0.6){
//         comando = 'Sair';
//     }
//     else{
//         console.log('Ainda não é o comando de sair. Repetindo');

//     }
// }
// console.log('Comando "sair" recebido. Sistema encerrado.');

//Exercicio 2
// let estaLogado = false;
// let contador = 0
// while(contador < 3){
//     console.log("Você não está logado." + (contador + 1));
//     contador += 1 
//     // estaLogado = true
    
// }
// console.log("Você está logado")

//Exercicio 3 
let item = 0
const total = 15
let contador = 0

do{
    if(item <= total){
        console.log('o item ta em', item)
        contador += item
    }
    item += 5
}
while(item <= total){
    
    console.log(contador)
}



