const botao = document.querySelector(".botaoOla");

if(botao){
    const destino = document.getElementById("conteudo");

    if(destino){
        botao.onclick = function(){
            destino.scrollIntoView({
                behavior: "smooth"
            });
        };
    }
}

const botaoSobre = document.querySelector(".botaoSobre");

if(botaoSobre){
    const secao = document.getElementById("secaoEducacao");

    if(secao){
        botaoSobre.onclick = function(){
            secao.scrollIntoView({
                behavior: "smooth"
            });
        };
    }
}

const btnProjetos = document.getElementById("btnProjetos");

if(btnProjetos){
    btnProjetos.onclick = function(){
        const secao = document.getElementById("secaoProjetos");

        secao.scrollIntoView({
            behavior: "smooth"
        });
    };
}