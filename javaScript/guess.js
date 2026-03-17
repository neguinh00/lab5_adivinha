let numeroSecreto = Math.floor(Math.random() * 100);

function verificar(){

let valor = document.getElementById("numero").value

if(valor == numeroSecreto){

    document.getElementById("mensagem").innerText =  "VOCE ACERTOU!!!!!!"
    document.body.style.setProperty("background-color","green")
}

else if(valor < numeroSecreto){

document.getElementById("mensagem").innerText = "O SEU NÚMERO É MAIOR"
document.body.style.setProperty("background-color","red")

}

else{

document.getElementById("mensagem").innerText = "O SEU NÚMERO É MENOR"
document.body.style.setProperty("background-color","red")



}

}