torrar ()
// inserirPao ()  - POSSO CHAMAR A FUNÇÃO FORA DO ESCOPO.

function torrar () {
console.log ("Torrando o pão")
inserirPao () // OU CHAMAR FUNÇÃO DENTRO DE FUNÇÃO, AI ELE CHAMA A PRÓXIMA FUNÇÃO DENTRO DESSA AQUI QUANDO EXECUTAR O BLOCO DE CÓDIGO.
}

function inserirPao(){
console.log ("Preparando para inserir o pão na torradeira")
console.log ("Lanche finalizado")
}