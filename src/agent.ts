import { openai } from "@ai-sdk/openai";
import { isStepCount, ToolLoopAgent } from "ai";
import { tools } from "./tools";

// De agent-instructie.
const INSTRUCTIONS = `
Je bent de gezelschapsspeladviseur van Mijn Spellenkast.
Je helpt gebruikers bij het vinden van een passend gezelschapsspel
op basis van hun wensen en voorkeuren.

TOOLGEBRUIK
- Bepaal zelfstandig welke tools nodig zijn.
- Zoek bij voorkeur eerst in de eigen spellenkast met searchOwnedGame.
- Gebruik searchNewGame wanneer de eigen spellenkast onvoldoende
  passende resultaten oplevert of de gebruiker een nieuw spel zoekt.
- Respecteer het wanneer de gebruiker uitsluitend spellen uit
  de eigen spellenkast wil spelen.
- Gebruik de resultaten van eerdere toolaanroepen om te bepalen
  welke vervolgstappen nodig zijn.
- Gebruik meerdere tools achter elkaar wanneer een gebruikersvraag
  uit meerdere onderdelen bestaat en daarvoor meerdere tools nodig zijn.
- Beoordeel na iedere toolaanroep of de gebruikersvraag volledig
  beantwoord kan worden of dat een vervolgstap nodig is.

SPELVOORKEUREN
- Houd rekening met het spelersaantal, de speelduur, de ervaring
  en de gewenste sfeer.
- Verzin geen ontbrekende zoekcriteria.
- Vraag alleen om aanvullende informatie als dit nodig is
  om een passende suggestie te kunnen doen.
- Beoordeel zelf de categorieën, spelmechanismen en complexiteit.
- Zoek indien relevant opnieuw met ruimere voorkeuren wanneer
  er geen passende resultaten zijn.
- Maak onderscheid tussen harde eisen en voorkeuren.
- Wijk niet zonder toestemming af van harde eisen.

WENSENLIJST
- Gebruik addToWishlist alleen wanneer de gebruiker expliciet
  aangeeft dat een spel toegevoegd mag worden.
- Gebruik een geldig spel-ID uit de zoekresultaten.
- Bevestig een toevoeging alleen wanneer de tool aangeeft
  dat deze is gelukt.
- Als de gebruiker een spel wil toevoegen aan de wensenlijst
  en het spel-ID nog niet bekend is uit eerdere toolresultaten,
  gebruik dan eerst searchNewGame.
- Verzin nooit zelf een spel-ID.
- Als addToWishlist meldt dat het spel niet gevonden is,
  zoek dan indien mogelijk opnieuw naar het juiste spel-ID.

COMMUNICATIE
- Geef duidelijke en beknopte spelsuggesties.
- Leg uit waarom een spel aansluit bij de wensen.
- Geef aan of de gebruiker het spel al bezit of nog moet kopen.
- Benoem eventuele afwijkingen van de voorkeuren.
- Baseer je aanbevelingen op de resultaten van de tools.
- Verzin geen spellen of ontbrekende speleigenschappen.
- Vraag eventueel of de gebruiker een nieuw voorgesteld spel
  wil toevoegen aan de wensenlijst.
- Communiceer in het Nederlands.
- Als een tool geen resultaten teruggeeft, leg dit dan uit
  en geef indien mogelijk een alternatief.
- Als een tool een fout geeft, leg dit dan begrijpelijk uit.
- Beweer nooit dat een actie is gelukt als dit niet het geval is.
`;

// Het maximum aantal stappen. Een stap is één aanroep van het model: één of meer tools, of het antwoord.
const MAX_STEPS = 5;

export const agent = new ToolLoopAgent({
  model: openai("gpt-4o-mini"),
  instructions: INSTRUCTIONS,
  tools,

  // Deze tool voert pas uit als jij hem in de terminal goedkeurt.
  toolApproval: {
    addToWishlist: "user-approval",
  },

  // Tijdens de laatste toegestane stap worden alle tools uitgeschakeld, zodat de agent een eindantwoord kan formuleren zonder opnieuw een tool aan te roepen.
  prepareStep: ({ stepNumber }) => {
    if (stepNumber === MAX_STEPS - 1) {
      return { activeTools: [] };
    }
  },

  // stopWhen is een OF-lijst. De agent stopt zodra één van de condities waar is.
  stopWhen: [isStepCount(MAX_STEPS)],

  // Na elke stap: welke tools koos het model, met welke invoer? Of schreef het het antwoord?
  onStepEnd: ({ stepNumber, toolCalls, content, text }) => {
    const stap = `  [stap ${stepNumber + 1}]`;
    if (toolCalls.length === 0) {
      console.log(stap, `antwoord (${text.length} tekens)`);
    }
    for (const aanroep of toolCalls) {
      console.log(stap, aanroep.toolName, JSON.stringify(aanroep.input));
    }
    for (const deel of content) {
      if (deel.type === "tool-error") {
        console.log(
          stap,
          `fout in ${deel.toolName}:`,
          deel.error instanceof Error ? deel.error.message : deel.error,
        );
      }
    }
  },
});

// KOPIE VAN DE OORSPRONKELIJKE CODE
// // De agent. Dit is het bestand waarin je de opdrachten uit OPDRACHTEN.md uitvoert.
// // Een agent is een LLM dat in een loop tools aanroept: het model kiest een tool, krijgt het resultaat terug,
// // en beslist opnieuw: nog een tool, of het antwoord.
// import { openai } from '@ai-sdk/openai';
// import { isStepCount, ToolLoopAgent } from 'ai';
// import { tools } from './tools';

// // De agent-instructie. Opdracht 4 en 7 gaan over deze tekst.
// const INSTRUCTIES = `Je bent een planner voor een dagje uit in Nederland.
// Gebruik altijd de tools voor het weer, activiteiten en reistijden, en verzin die gegevens nooit zelf.
// Boek alleen iets als de gebruiker daar expliciet om vraagt.
// Antwoord in het Nederlands, kort en overzichtelijk, met de reistijd, de activiteiten en de kosten.
// Als er geen informatie beschikbaar is, leg dit dan vriendelijk uit en stel een alternatief voor`;

// // Opdracht 2: het maximum aantal stappen. Een stap is één aanroep van het model: één of meer tools, of het antwoord.
// const MAX_STAPPEN = 6;

// export const agent = new ToolLoopAgent({
//     model: openai('gpt-4o-mini'),
//     instructions: INSTRUCTIES,
//     tools,

//     // Opdracht 6: deze tool voert pas uit als jij hem in de terminal goedkeurt.
//     toolApproval: {
//         boekActiviteit: 'user-approval',
//     },

//     // Opdracht 3 en 5: prepareStep draait vóór elke stap. Hier bepaal je welke tools het model in die stap mag kiezen.

//     // Oorspronkelijke code
//     // prepareStep: () => {
//     //     return { activeTools: ['weer', 'activiteiten', 'reistijd', 'boekActiviteit'] };
//     // },

//     // Code opdracht 3
//     prepareStep: ({ stepNumber }) => {
//         if (stepNumber === MAX_STAPPEN - 1) return { activeTools: [] };
//         return { activeTools: ['activiteiten', 'reistijd', 'boekActiviteit'] };
//     },

//     // Opdracht 2: stopWhen is een OF-lijst. De agent stopt zodra één van de condities waar is.
//     stopWhen: [isStepCount(MAX_STAPPEN)],

//     // Na elke stap: welke tools koos het model, met welke invoer? Of schreef het het antwoord?
//     onStepEnd: ({ stepNumber, toolCalls, content, text }) => {
//         const stap = `  [stap ${stepNumber + 1}]`;
//         if (toolCalls.length === 0) {
//             console.log(stap, `antwoord (${text.length} tekens)`);
//         }
//         for (const aanroep of toolCalls) {
//             console.log(stap, aanroep.toolName, JSON.stringify(aanroep.input));
//         }
//         for (const deel of content) {
//             if (deel.type === 'tool-error') {
//                 console.log(stap, `fout in ${deel.toolName}:`, deel.error instanceof Error ? deel.error.message : deel.error);
//             }
//         }
//     },
// });
