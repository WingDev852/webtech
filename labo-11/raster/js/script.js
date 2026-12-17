// js/script.js - oefening 2: het raster
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const kleuren = ["rood", "geel", "blauw", "wit"];
const aantalVakken = 300;

const raster = document.querySelector(".raster");

function bouwRaster() {
	raster.replaceChildren();

	for (let i = 0; i < aantalVakken; i++) {
		const element = document.createElement("p");
		const kleur = kleuren[Math.floor(Math.random() * kleuren.length)];
		element.classList.add(kleur);
		raster.append(element);
	}
}

bouwRaster();

document.querySelector(".opnieuw").addEventListener("click", bouwRaster);

