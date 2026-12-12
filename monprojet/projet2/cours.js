const expliquer=document.getElementById("explication"); 
const chose_a_afficher=document.getElementById("contene_explication");   
const explique2=document.getElementById("affiche2");   
const bouton2=document.getElementById("explication2"); 
const bouton3=document.getElementById("apparition-boule"); 
const apparition=document.getElementById("boule"); 
const bouton4=document.getElementById("scannerexplication"); 
const mot_expli=document.getElementById("mot_a_expliquer");
const bouton5=document.getElementById("utilite_scanner");  
const affiche_exp_scan=document.getElementById("explication_scanner1");
const bouton6=document.getElementById("bouton6"); 
const explication_scanner2=document.getElementById("explication_scanner2"); 

//------------------------------------------------ 
expliquer.addEventListener("click",function(){
if (chose_a_afficher.style.display==="none"){
     chose_a_afficher.style.display="block";
     } 
     else{ 
        chose_a_afficher.style.display="none";
     }
}); 

 //---------bouton2------------
bouton2.addEventListener("click",function(){ 
if (explique2.style.display==="none"){ 
    explique2.style.display="block";
}
  else{
       explique2.style.display="none";
  }   
}); 
 
 //-----------bouton3-----------
 bouton3.addEventListener("click", function(){
     if(apparition.style.display === "block"){
          apparition.style.display = "none";
     }
     else{
      apparition.style.display="block";
 }
     });
  //------bouton4----------------- 
      
bouton4.addEventListener("click",function(){
   if(mot_expli.style.display==="block"){
         mot_expli.style.display="none";
   }   
      else{ 
           mot_expli.style.display="block";
      }
}); 
 
 //---------------------------------
bouton5.addEventListener("click",function(){
   if(affiche_exp_scan.style.display==="none"){
     affiche_exp_scan.style.display="block";
     affiche_exp_scan.textContent="c est une classe ,il indique au pc que la variable 'scanner' que j ai cree permet de lire ";     
   }
     else{ 
          affiche_exp_scan.style.display="none";
     } 
}); 

 bouton6.addEventListener("click",function(){
     if(affiche_exp_scan.style.display==="none"){
     explication_scanner2.style.display="block"; 
     explication_scanner2.textContent="new ordonne à Java de fabriquer concrètement cet objet en mémoire • . Le signe = range cet objet tout neuf dans ta variable scanner."  
      
     affiche_exp_scan.textContent="c est une classe ,il indique au pc que la variable 'scanner' que j ai cree permet de lire ";     
}
  else{ 
       explication_scanner2.style.display="none";
  } 
 });
