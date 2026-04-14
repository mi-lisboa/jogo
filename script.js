let numeroSecreto=Math.floor(Math.random()*10) +1;

Function verificar() {
    let palpite= document.getElementById("inputNumero").value;
    let mensagem= document.getElementoByid ("mensagem");
    
    if (palpite= numeroSecreto){
        mensagem.innerText = "voce acertou";
        
    }
}