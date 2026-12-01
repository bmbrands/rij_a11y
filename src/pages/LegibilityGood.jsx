import React from 'react';
import './LegibilityGood.css';

export default function LegibilityGood() {
  return (
    <div className="legibility-good">
      <article className="good-article">
        <h2>Monopoly Spelregels</h2>
        <p className="article-meta">De complete gids voor het populairste bordspel ter wereld</p>

        <p>
          Monopoly is een bordspel dat draait om het kopen en verhandelen van vastgoed. Het doel is om
          je tegenstanders failliet te laten gaan door slim te investeren in straten, huizen en hotels.
          Het spel is geschikt voor 2 tot 8 spelers en een potje duurt gemiddeld 1 tot 3 uur.
        </p>

        <h3>Voorbereiding</h3>
        <p>
          Elke speler kiest een pionnetje en ontvangt 1.500 euro startgeld van de bank. Het geld
          wordt als volgt verdeeld: 2x 500, 4x 100, 1x 50, 1x 20, 2x 10, 1x 5 en 5x 1. Eén speler
          wordt aangewezen als bankier. Leg de Kans- en Algemeen Fonds-kaarten geschud op het bord.
        </p>

        <h3>Een beurt spelen</h3>
        <p>
          Gooi met twee dobbelstenen en verplaats je pion het aantal ogen vooruit. Als je op een
          straat, station of nutsbedrijf komt dat nog niet verkocht is, mag je het kopen van de bank
          voor de prijs die op het bord staat. Wil je niet kopen, dan wordt het geveild aan de
          hoogste bieder.
        </p>
        <p>
          Kom je op een straat van een andere speler, dan betaal je huur. Hoe meer straten van
          dezelfde kleur je bezit, hoe hoger de huur. Gooi je dubbel, dan mag je nog een keer.
          Gooi je drie keer achter elkaar dubbel, dan ga je direct naar de gevangenis.
        </p>

        <h3>Straten en bouwen</h3>
        <p>
          Als je alle straten van dezelfde kleur bezit, heb je een monopolie. Dan mag je huizen
          kopen en op je straten plaatsen. Je moet gelijkmatig bouwen: het verschil tussen het
          aantal huizen op straten van dezelfde kleur mag nooit meer dan 1 zijn. Na vier huizen
          mag je een hotel plaatsen. Huizen maken de huur flink duurder voor je tegenstanders.
        </p>

        <h3>Speciale vakjes</h3>
        <p>
          Het bord heeft verschillende speciale vakjes. Op Start ontvang je 200 euro als je er
          overheen gaat. De Inkomstenbelasting kost je 200 euro of 10% van je bezit. Bij de Kans-
          en Algemeen Fonds-vakjes trek je een kaart en voer je de instructie uit. Vrij Parkeren is
          gewoon een rustplek. Ga naar de gevangenis stuurt je direct naar de gevangenis zonder
          langs Start te gaan.
        </p>

        <h3>De gevangenis</h3>
        <p>
          Je komt in de gevangenis als je op het vakje "Ga naar de gevangenis" terechtkomt, een
          kaart trekt die je naar de gevangenis stuurt, of drie keer achter elkaar dubbel gooit.
          Je kunt eruit door dubbel te gooien (maximaal 3 pogingen), 50 euro te betalen, of een
          "Verlaat de gevangenis zonder te betalen"-kaart te gebruiken.
        </p>

        <h3>Failliet en winnen</h3>
        <p>
          Als je niet genoeg geld hebt om huur of belasting te betalen, moet je bezittingen verkopen
          of hypotheek nemen op je straten. Kun je nog steeds niet betalen, dan ben je failliet en
          lig je uit het spel. Al je bezittingen gaan naar de speler aan wie je moest betalen. De
          laatste speler die overblijft, wint het spel.
        </p>
      </article>
    </div>
  );
}
