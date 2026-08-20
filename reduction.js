let prixUnitaire = Number(prompt("Entrer le prix unitaire du produit"))
let quantite = Number(prompt("Entrer la quantité"))

let total = prixUnitaire*quantite

if(total<20000){
    alert("Pas de reduction")
}else if(total>=20000 && total<50000){
    let reduction = (total*5)/100
    let prixF = total - reduction
    alert("Vous avez une reduction de 5%, vous allez payer ", prixF)
}else if(total>=50000 && total<100000){
    let reduction = (total*10)/100
    let prixF = total - reduction
    alert("Vous avez une reduction de 5%, vous allez payer ", prixF)
}else if(total>=100000){
    let reduction = (total*15)/100
    let prixF = total - reduction
    alert("Vous avez une reduction de 5%, vous allez payer ", prixF)
}