const senhaIndice = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'U', 'V', 'W', 'X', 'Y', 'Z', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 
'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 'u', 'v', 'w', 'x', 'y', 'z', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '!', '@', '#', '$', '%', '&', '*' ]


document.querySelector('#btn-gerar');addEventListener('click',()=> {
const senhaSorteada = parseInt(Math.random()*32);
document.querySelector('#campo-senha').textContent = senhaIndice[senhaSorteada];

const indiceSorteado1 = parseInt(Math.random() * 15);
const Senha= senhaIndice[indiceSorteado1];


document.querySelector('#campo-senha').textContent = senhaIndice;
    
    

})