// js/script.js - oefening 1: het paneel en de teller
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const knop = document.querySelector(".paneelknop");
const paneel = document.querySelector("#paneel");

knop.addEventListener("click", togglePaneel);

function togglePaneel(){
    paneel.classList.toggle("open");
}

let teller = 0;
const knopBestel = document.querySelector(".bestel");
const resultaat = document.querySelector(".teller")
knopBestel.addEventListener("click",  verhoogTeller);

function verhoogTeller(){
let toReplace = 
  teller += 1;
  txt = txt.replace(toReplace, teller)
  resultaat.textContent = `${teller} koffies besteld`;
  if (teller >= 5){
    resultaat.classList.add("druk");
  }

}