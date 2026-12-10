// js/script.js - oefening 2: waarden en rekenen
// Schrijf onder elke opdracht je code. Alles verschijnt in de console.
// Regels: const tenzij je een reden hebt voor let, template literals, puntkomma's.

// 2.1 Maak variabelen voor je voornaam, je naam en je woonplaats.
//     Toon: Hallo, ik ben Bert Sterkx en ik woon in Antwerpen.
//     (met je eigen gegevens, in één template literal)

const voornaam = "Rocky";
const achternaam = "Lai";
let woonplaats = "Kapellen";

console.log(`Hallo, ik ben ${voornaam} ${achternaam} en ik woon in ${woonplaats}`);


// 2.2 Maak urenInEenDag, dagenInEenJaar en urenInEenJaar (die laatste bereken je).
//     Toon: In een jaar zijn er 8760 uren.

const urenInEenDag = 24;
const dagenInEenJaar = 365;
const urenInEenJaar = urenInEenDag * dagenInEenJaar;

console.log(`In een jaar zijn er ${urenInEenJaar} uren.`);


// 2.3 Bereken op dezelfde manier het aantal minuten in een decennium (reken met 365 dagen).
//     Kies zelf goede namen. Toon: In een decennium zijn er ... minuten.

const dagenInEenDecennium = 365 * 10;
const urenInEenDecennium = dagenInEenDecennium * urenInEenDag;
const minutenInEenDecennium = urenInEenDecennium * 60;

console.log(`In een decennium zijn er ${minutenInEenDecennium} minuten.`);


// 2.4 Hoeveel seconden ben jij oud? Vertrek van je leeftijd in jaren.
//     Toon: Ik ben ongeveer ... seconden oud.

const leeftijdInJaar = 20;
const secondenInEenJaar = 365 * 24 * 60 * 60;
const secondenInMijnLeven = leeftijdInJaar * secondenInEenJaar;

console.log(`Ik ben ongeveer ${secondenInMijnLeven} seconden oud.`);


// 2.5 Iemand is 912000000 seconden oud. Hoeveel volledige jaren is dat?
//     Toon: Wie 912000000 seconden oud is, is ... jaar.

const seconden = 912000000;
const volledigeJaren = Math.floor(seconden / secondenInEenJaar);

console.log(`Wie ${seconden} seconden oud is, is ${volledigeJaren} jaar.`);


// 2.6 Een rechthoek: basisInCm is 2, hoogteInCm is 3.
//     Toon: De oppervlakte is 6 cm².
//     Toon: De omtrek is 10 cm.

const basisInCm = 2;
const hoogteInCm = 3;
const oppervlakte = basisInCm * hoogteInCm;
const omtrek = 2 * (basisInCm + hoogteInCm);

console.log(`De oppervlakte is ${oppervlakte} cm².`);
console.log(`De omtrek is ${omtrek} cm.`);


// 2.7 Een koffie kost 3.2 euro. Je bestelt er 3.
//     Toon eerst het totaal zoals JavaScript het berekent.
//     Toon dan: Totaal: 9.60 euro

const prijsPerKoffie = 3.2;
const aantalKoffies = 3;
const totaal = prijsPerKoffie * aantalKoffies;

console.log(totaal);
console.log(`Totaal: ${totaal.toFixed(2)} euro`);


// 2.8 Een string heeft eigenschappen en methods.
const zin = "Edgar Degas was a French artist famous for his paintings, sculptures, prints, and drawings.";
//     Toon het aantal tekens van zin.
//     Toon alleen het stuk "French artist" (slice).
//     Toon de zin met "famous" vervangen door "known".
//     Toon de zin in hoofdletters.
//     Toon of het woord "dance" in de zin staat.

console.log(zin.length);
console.log(zin.slice(zin.indexOf("French artist"), zin.indexOf("French artist") + "French artist".length));
console.log(zin.replace("famous", "known"));
console.log(zin.toUpperCase());
console.log(zin.includes("dance"));

