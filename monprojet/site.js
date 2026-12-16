const bouton1=document.getElementById("ajouter");  
const champ=document.getElementById("entrer");

const contenu=document.getElementById("contenu"); 
const affiche=document.getElementById("afficher");
const bouton=document.getElementById("boutonzone");

 
 
 bouton1.addEventListener("click", function(){ 
     if(contenu.style.display==="block"){
        contenu.style.display="none";
     }
     else{
        contenu.style.display="block";
     }
});
 



bouton.addEventListener("click", function(event){ 
const tache=champ.value.trim();  
 const rec_id=event.target.id;
  
   if(rec_id ==="enregistrer"){ 
 const une_element=document.createElement("ul"); 
      une_element.style.color="green";
      une_element.textContent=tache;    
      affiche.append(une_element);
 champ.value="";
 }
   
    else if(rec_id==="supprimer"){ 
     affiche.lastChild.remove();
     }
  
 });    
      

  

 
