const fila = ["Pedro", "Josuke", "Antotio"];

console.log("Fila de Clientes: " + fila);

function exibirFila(){
    if (fila.length === 0){
        console.log("Fila vazia")
    }else {
        console.log('Fila atual' + fila);
    }
}

function antendeCliente(cliente){
    console.log('Atendendo o  cliente: ' + cliente);
    fila.shift();
}

while (fila.length > 0){
    antendeCliente(fila[0]);
}

console.log("Fim da Fila");