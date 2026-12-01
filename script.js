let telefone = document.getElementById("telefone");

telefone.addEventListener("input", function(){

    let valor = telefone.value;

    // Remove letras e símbolos
    valor = valor.replace(/\D/g, "");

    // Limita em 11 números
    valor = valor.slice(0, 11);

    // Máscara
    valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");
    valor = valor.replace(/(\d{5})(\d)/, "$1-$2");

    telefone.value = valor;
});

document.getElementById("meuForm").addEventListener("submit", function(event){
    event.preventDefault(); //Impede o envio padrão do formulário



    //Captura os valores dos campos do formulário
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("msg").value;
    let telefone = document.getElementById("telefone").value;

    //Verificação de campos vazios
    if(nome === "" || email === "" || mensagem === "" || telefone === ""){
        alert("Por favor, preencha todos os campos");
        return;
    }

    // Exemplo de validação de email simples
    let emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailValido.test(email)){
        alert("Por favor, insira um email válido");
        return;
    }

    //Exibir os valores nos elementos HTML
    document.getElementById("exibeNome").innerText = nome;
    document.getElementById("exibeEmail").innerText = email;
    document.getElementById("exibeTelefone").innerText = telefone;
    document.getElementById("exibeMensagem").innerText = mensagem;

    alert("Formulário enviado com sucesso!");

});