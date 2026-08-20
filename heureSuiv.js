let heure = Number(prompt("Entrer l'heure"))
let min = Number(prompt("Entrer la minute"))
let sec = Number(prompt("Entrer la seconde"))

if((heure >= 0 && heure <= 23) && (min >= 0 && min <= 59) && (sec >= 0 && sec <= 59)){
    if(sec < 59){
        alert(heure+" "+min+" "+(sec+1))
    }else if(sec === 59 && min < 59){
        alert(heure+" "+(min+1)+" "+(sec = 0 ))
    }else if(sec === 59 && min ===59 ){
        alert((heure+1)+" "+(min = 0)+" "+(sec = 0))
    }else if(heure === 23 && min === 59 && sec===59){
        alert((0)+" "+(0)+" "+(0))
    }
}else {
    alert("Entrer une heure valide")
}