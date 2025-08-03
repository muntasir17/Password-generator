let scrollRevealOption = {
    distance: "15px",
    duration: 500,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 500,
});
let passwords = ["8f#LrP1@zWvX","Tp$9vA7!kLmQ","xR@3mZ8#nGo2","Kv%5tY1*eHsW","Zu!9pE4^bDtJ","Fm$7kN3@rQvM","Ya*1zJ6#xLpB","Wt&2oU9^eFbC","Hs@8xV5#qRzT","Bc^4gL1!kWuN","Xe@3sP7%vLdK","Qp#6tM9^zAxE","Jv$5bY3!rZoH","Ln&1oE6@xPwC","Mz#8uT4^kHvF","Rg!2yN7%eBdL","Tu@9mK5#pXzJ","Zc^3vL8*rWoQ","Sw!6xY2@nHbM","Nf#1tP4%kQzA"
];
let text = document.querySelector(".text");
let generate = document.querySelector(".generate");
let copybtn = document.querySelector(".copybtn");
generate.addEventListener("click",()=>{
let rando = Math.floor(Math.random () * passwords.length);
let password = passwords[rando];
console.log(password);
text.innerHTML = password;
});
copybtn.addEventListener("click",()=>{
navigator.clipboard.writeText(text.innerHTML)
});
