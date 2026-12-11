const expliquer=document.getElementById("explication"); 
const chose_a_afficher=document.getElementById("contene_explication");   
const explique2=document.getElementById("affiche2");   
const bouton2=document.getElementById("explication2"); 
const bouton3=document.getElementById("apparition-boule"); 
const apparition=document.getElementById("boule"); 
 
expliquer.addEventListener("click",function(){
if (chose_a_afficher.style.display==="none"){
     chose_a_afficher.style.display="block";
     } 
     else{ 
        chose_a_afficher.style.display="none";
     }
}); 

 
bouton2.addEventListener("click",function(){ 
if (explique2.style.display==="none"){ 
    explique2.style.display="block";
}
  else{
       explique2.style.display="none";
  }   
}); 
 
 
 bouton3.addEventListener("click", function(){
       
  
     if(apparition.style.display === "block"){
          apparition.style.display = "none";
     }
 else{
      apparition.style.display="block";
 }
     });
