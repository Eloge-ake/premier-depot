let userAnnee = Number(prompt("Entrer une année"))

if((userAnnee % 4 === 0 && userAnnee % 100 != 0) || (userAnnee % 100 == 0 && userAnnee % 400 == 0)){
    alert("C'est une annee bis")
}else{
    alert("C'est pas une annee bis")
}