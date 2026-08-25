const clientes = ["Samuel", "Joana"];

for(sujeito of clientes){
    console.log("Cliente: " + sujeito);
}

clientes.push("Matheus");
console.log("\nadicionando um cliente... ")

for(item of clientes){
    console.log("Clientes: " + item);
}