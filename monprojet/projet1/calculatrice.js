let affiche = document.getElementById("afficher");
let cliquer1 = document.getElementById("clic1");
let cliquer2 = document.getElementById("clic2");
let cliquer3 = document.getElementById("clic3"); 
let cliquer4 = document.getElementById("clic4"); 
let cliquer5 = document.getElementById("clic5"); 
let cliquer6 = document.getElementById("clic6"); 
let cliquer7 = document.getElementById("clic7"); 
let cliquer8 = document.getElementById("clic8");
let cliquer9 = document.getElementById("clic9");
let cliqueplus = document.getElementById("clic+");
let cliquemoin = document.getElementById("clic-");
let cliquerfois = document.getElementById("clicx");
let cliqueegal = document.getElementById("egalite");

 
 function boutton1() {
  affiche.innerText += "1";
}
function boutton2() {
    affiche.innerText += "2";
  }
  function boutton3() {
    affiche.innerText += "3";
  }
  function boutton4() {
    affiche.innerText += "4";
  }
  function boutton5() {
    affiche.innerText += "5";
  }
  function boutton6() {
    affiche.innerText += "6";
  }
  function boutton7() {
    affiche.innerText += "7";
  }
  function boutton8() {
    affiche.innerText += "8";
  }
  function boutton9() {
    affiche.innerText += "9";
  }
   function boutton_addition(){ 
    affiche.innerText += "+"; 
   }      
   function boutton_multiplier(){ 
    affiche.innerText += "*"; 
   }      
   function calculer() {
    affiche.innerText = eval(affiche.innerText);
  }
   
cliquer1.addEventListener("click", boutton1);
cliquer2.addEventListener("click", boutton2);
cliquer3.addEventListener("click", boutton3); 
cliquer4.addEventListener("click", boutton4); 
cliquer5.addEventListener("click", boutton5); 
cliquer6.addEventListener("click", boutton6); 
cliquer7.addEventListener("click", boutton7); 
cliquer8.addEventListener("click", boutton8); 
cliquer9.addEventListener("click", boutton9); 
cliqueplus.addEventListener("click",  boutton_addition); 
cliquerfois.addEventListener("click",boutton_multiplier);
cliqueegal.addEventListener("click", calculer);