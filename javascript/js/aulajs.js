let botao = document.getElementById("btn-clicar");
let resultado = document.getElementById("resultado-clique");
let clique = 0

botao.addEventListener('click', function(){
    clique ++
    resultado.textContent= `Você clicou ${clique} no botão`
})