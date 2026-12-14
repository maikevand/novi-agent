// De tools van Mijn Spellenkast met hardcoded data.

import { tool } from "ai";
import { z } from "zod";

type Game = {
  id: string;
  slug: string;
  name: string;
  players: {
    min: number | null;
    max: number | null;
  };
  playtime: {
    min: number | null;
    max: number | null;
  };
  categories: {
    slug: string;
    name: string;
  }[];
  mechanics: {
    slug: string;
    name: string;
  }[];
  complexity: {
    average: number;
    votes: number;
  } | null;
  minAge: number | null;
  tagline: string | null;
};

const OWNED_GAMES: Game[] = [
  {
    id: "mock-1",
    slug: "pandemic",
    name: "Pandemic",
    players: { min: 2, max: 4 },
    playtime: { min: 45, max: 45 },
    categories: [{ slug: "strategy", name: "Strategy" }],
    mechanics: [
      { slug: "cooperative-game", name: "Cooperative Game" },
      { slug: "hand-management", name: "Hand Management" },
    ],
    complexity: { average: 2.4, votes: 100 },
    minAge: 8,
    tagline: "Werk samen om de wereld te redden van ziektes.",
  },
  {
    id: "mock-2",
    slug: "regenwormen",
    name: "Regenwormen",
    players: { min: 2, max: 7 },
    playtime: { min: 20, max: 30 },
    categories: [
      { slug: "dice", name: "Dice" },
      { slug: "family", name: "Family" },
    ],
    mechanics: [
      { slug: "push-your-luck", name: "Push Your Luck" },
      { slug: "dice-rolling", name: "Dice Rolling" },
    ],
    complexity: { average: 1.2, votes: 100 },
    minAge: 8,
    tagline: "Verzamel regenwormen door te dobbelen en risico te nemen.",
  },
  {
    id: "mock-3",
    slug: "ligretto",
    name: "Ligretto",
    players: { min: 2, max: 4 },
    playtime: { min: 10, max: 15 },
    categories: [
      { slug: "card-game", name: "Card Game" },
      { slug: "real-time", name: "Real-time" },
    ],
    mechanics: [{ slug: "pattern-building", name: "Pattern Building" }],
    complexity: { average: 1.1, votes: 100 },
    minAge: 8,
    tagline: "Speel zo snel mogelijk je kaarten weg.",
  },
];

const NEW_GAMES: Game[] = [
  {
    id: "mock-4",
    slug: "azul",
    name: "Azul",
    players: { min: 2, max: 4 },
    playtime: { min: 30, max: 45 },
    categories: [{ slug: "abstract-strategy", name: "Abstract Strategy" }],
    mechanics: [
      { slug: "tile-placement", name: "Tile Placement" },
      { slug: "pattern-building", name: "Pattern Building" },
    ],
    complexity: { average: 1.8, votes: 100 },
    minAge: 8,
    tagline: "Maak het mooiste tegelmozaïek en verzamel punten.",
  },
  {
    id: "mock-5",
    slug: "hitster",
    name: "HITSTER",
    players: { min: 2, max: 10 },
    playtime: { min: 30, max: 30 },
    categories: [
      { slug: "party-game", name: "Party Game" },
      { slug: "music", name: "Music" },
    ],
    mechanics: [
      { slug: "trivia", name: "Trivia" },
      { slug: "ordering", name: "Ordering" },
    ],
    complexity: { average: 1.1, votes: 100 },
    minAge: 16,
    tagline:
      "Luister naar bekende hits en plaats ze in de juiste chronologische volgorde.",
  },
  {
    id: "mock-6",
    slug: "the-quest-for-el-dorado",
    name: "De Zoektocht naar El Dorado",
    players: { min: 2, max: 4 },
    playtime: { min: 30, max: 60 },
    categories: [
      { slug: "adventure", name: "Adventure" },
      { slug: "exploration", name: "Exploration" },
    ],
    mechanics: [
      { slug: "deck-building", name: "Deck Building" },
      { slug: "race", name: "Race" },
      { slug: "modular-board", name: "Modular Board" },
    ],
    complexity: { average: 2.0, votes: 100 },
    minAge: 10,
    tagline:
      "Trek door de jungle en bereik als eerste de legendarische stad El Dorado.",
  },
  {
    id: "mock-7",
    slug: "uno",
    name: "UNO",
    players: { min: 2, max: 10 },
    playtime: { min: 15, max: 30 },
    categories: [
      { slug: "card-game", name: "Card Game" },
      { slug: "family", name: "Family" },
    ],
    mechanics: [
      { slug: "hand-management", name: "Hand Management" },
      { slug: "take-that", name: "Take That" },
      { slug: "matching", name: "Matching" },
    ],
    complexity: { average: 1.1, votes: 100 },
    minAge: 7,
    tagline:
      "Speel als eerste al je kaarten weg en vergeet niet UNO te roepen.",
  },
  {
    id: "mock-8",
    slug: "30-seconds",
    name: "30 Seconds",
    players: { min: 3, max: 20 },
    playtime: { min: 30, max: 30 },
    categories: [
      { slug: "party-game", name: "Party Game" },
      { slug: "word-game", name: "Word Game" },
      { slug: "trivia", name: "Trivia" },
    ],
    mechanics: [
      { slug: "team-based-game", name: "Team-Based Game" },
      { slug: "real-time", name: "Real-Time" },
    ],
    complexity: { average: 1.2, votes: 100 },
    minAge: 12,
    tagline:
      "Omschrijf binnen dertig seconden zoveel mogelijk begrippen aan je team.",
  },
  {
    id: "mock-9",
    slug: "sky-team",
    name: "Sky Team",
    players: { min: 2, max: 2 },
    playtime: { min: 20, max: 20 },
    categories: [{ slug: "aviation", name: "Aviation" }],
    mechanics: [
      { slug: "cooperative-game", name: "Cooperative Game" },
      { slug: "dice-placement", name: "Dice Placement" },
      { slug: "communication-limits", name: "Communication Limits" },
    ],
    complexity: { average: 2.1, votes: 100 },
    minAge: 12,
    tagline:
      "Werk samen als piloot en copiloot om een vliegtuig veilig te landen.",
  },
  {
    id: "mock-10",
    slug: "catan",
    name: "Catan",
    players: { min: 3, max: 4 },
    playtime: { min: 60, max: 90 },
    categories: [
      { slug: "economic", name: "Economic" },
      { slug: "negotiation", name: "Negotiation" },
    ],
    mechanics: [
      { slug: "trading", name: "Trading" },
      { slug: "dice-rolling", name: "Dice Rolling" },
      { slug: "network-building", name: "Network Building" },
    ],
    complexity: { average: 2.3, votes: 100 },
    minAge: 10,
    tagline:
      "Verzamel grondstoffen, handel met medespelers en bouw dorpen en steden.",
  },
  {
    id: "mock-11",
    slug: "6-nimmt",
    name: "6 neemt!",
    players: { min: 2, max: 10 },
    playtime: { min: 45, max: 45 },
    categories: [
      { slug: "card-game", name: "Card Game" },
      { slug: "number", name: "Number" },
    ],
    mechanics: [
      { slug: "hand-management", name: "Hand Management" },
      {
        slug: "simultaneous-action-selection",
        name: "Simultaneous Action Selection",
      },
    ],
    complexity: { average: 1.2, votes: 100 },
    minAge: 10,
    tagline:
      "Speel tactisch je kaarten en voorkom dat je strafpunten verzamelt.",
  },
];

const WISHLIST: string[] = [
  "mock-4", // Azul
  "mock-6", // De Zoektocht naar El Dorado
];

const gamePreferencesSchema = z.object({
  gamePreferences: z.object({
    players: z
      .number()
      .int()
      .positive()
      .optional()
      .describe(
        "Het gewenste aantal spelers. " +
          "Laat dit veld weg als de gebruiker geen spelersaantal opgeeft.",
      ),

    maxPlaytime: z
      .number()
      .int()
      .positive()
      .optional()
      .describe(
        "De maximale speelduur in minuten. " +
          "Laat dit veld weg als de gebruiker geen maximale speelduur opgeeft.",
      ),
  }),
});

type GamePreferences = z.infer<typeof gamePreferencesSchema>["gamePreferences"];

function filterGames(games: Game[], gamePreferences: GamePreferences): Game[] {
  return games.filter((game) => {
    const matchesPlayers =
      gamePreferences.players === undefined ||
      (game.players.min !== null &&
        game.players.max !== null &&
        gamePreferences.players >= game.players.min &&
        gamePreferences.players <= game.players.max);

    const matchesPlaytime =
      gamePreferences.maxPlaytime === undefined ||
      (game.playtime.max !== null &&
        game.playtime.max <= gamePreferences.maxPlaytime);

    return matchesPlayers && matchesPlaytime;
  });
}

// Zoekt in de eigen spellenkast op basis van de gebruikersvoorkeuren a.d.h.v. de filterGames functie. Datastructuur wordt aangehouden vanuit gamePreferencesSchema.
export const searchOwnedGame = tool({
  description:
    "Zoekt naar spellen in de eigen spellenkast. " +
    "Geeft een lijst met spellen die voldoen aan het gewenste spelersaantal en de maximale speelduur, inclusief speleigenschappen. " +
    "Geeft een lege lijst terug als er geen passende spellen zijn.",
  inputSchema: gamePreferencesSchema,

  execute: async ({ gamePreferences }) => {
    return filterGames(OWNED_GAMES, gamePreferences);
  },
});

// Zoekt nieuwe spellen op basis van de gebruikersvoorkeuren a.d.h.v. de filterGames functie. Datastructuur wordt aangehouden vanuit gamePreferencesSchema.
export const searchNewGame = tool({
  description:
    "Zoekt naar nieuwe spellen die de gebruiker nog niet bezit. " +
    "Geeft een lijst met spellen die voldoen aan het gewenste spelersaantal en de maximale speelduur, inclusief spel-ID's en speleigenschappen. " +
    "Geeft een lege lijst terug als er geen passende spellen zijn.",
  inputSchema: gamePreferencesSchema,

  execute: async ({ gamePreferences }) => {
    return filterGames(NEW_GAMES, gamePreferences);
  },

  // Tijdelijke test om een fout in de API-call te simuleren.
  //   - Promise: de functie is asynchroon.
  // - Game[]: bij een succesvolle uitvoering retourneert de functie een array met spellen.
  //   execute: async (): Promise<Game[]> => {
  //     throw new Error("De spellendatabase is tijdelijk niet beschikbaar.");
  //   },
});

// Voegt een nieuw spel toe aan de wensenlijst,
// mits het bestaat en nog niet op de wensenlijst staat.
export const addToWishlist = tool({
  description:
    "Voegt een spel toe aan de wensenlijst. " +
    "Gebruik deze tool alleen als de gebruiker aangeeft dat het spel toegevoegd mag worden. " +
    "Geeft terug of de toevoeging is gelukt, met een toelichtend bericht.",

  inputSchema: z.object({
    gameId: z
      .string()
      .describe(
        "Het unieke ID van het spel, zoals teruggegeven door searchNewGame. Verzin nooit zelf een ID.",
      ),
  }),

  execute: async ({ gameId }) => {
    // Voor de zekerheid controleren we of het spel bestaat.
    const game = NEW_GAMES.find((game) => game.id === gameId);

    if (!game) {
      return {
        success: false,
        message: "Het spel is niet gevonden.",
      };
    }

    if (WISHLIST.includes(gameId)) {
      return {
        success: false,
        message: `${game.name} staat al op de wensenlijst.`,
      };
    }

    WISHLIST.push(gameId);

    return {
      success: true,
      message: `${game.name} is toegevoegd aan de wensenlijst.`,
    };
  },
});

export const tools = { searchOwnedGame, searchNewGame, addToWishlist };

// KOPIE VAN DE OORSPRONKELIJKE CODE
// // De tools van de dagjeuit-planner. Alle gegevens zijn verzonnen, zodat je geen extra API-keys nodig hebt.
// // Je hoeft dit bestand voor de oefening niet te veranderen, behalve bij de opdracht "eigen tool".
// import { tool } from 'ai';
// import { z } from 'zod';

// const STEDEN = ['Amsterdam', 'Utrecht', 'Rotterdam', 'Den Haag', 'Haarlem'] as const;
// type Stad = (typeof STEDEN)[number];

// // Zoekt de stad op, ongeacht hoofdletters. Onbekende stad? Dan een fout, zodat je ook een foutscenario kunt testen.
// function vindStad(naam: string): Stad {
//     const stad = STEDEN.find((s) => s.toLowerCase() === naam.trim().toLowerCase());
//     if (!stad) {
//         throw new Error(`Geen gegevens voor ${naam}. Kies uit: ${STEDEN.join(', ')}.`);
//     }
//     return stad;
// }

// const WEER: Record<Stad, Record<'zaterdag' | 'zondag', { verwachting: string; temperatuur: number }>> = {
//     Amsterdam: { zaterdag: { verwachting: 'bewolkt', temperatuur: 12 }, zondag: { verwachting: 'zon', temperatuur: 15 } },
//     Utrecht: { zaterdag: { verwachting: 'regen', temperatuur: 10 }, zondag: { verwachting: 'zon', temperatuur: 16 } },
//     Rotterdam: { zaterdag: { verwachting: 'zon', temperatuur: 14 }, zondag: { verwachting: 'regen', temperatuur: 11 } },
//     'Den Haag': { zaterdag: { verwachting: 'harde wind', temperatuur: 11 }, zondag: { verwachting: 'bewolkt', temperatuur: 13 } },
//     Haarlem: { zaterdag: { verwachting: 'regen', temperatuur: 10 }, zondag: { verwachting: 'zon', temperatuur: 15 } },
// };

// type Activiteit = { naam: string; soort: 'binnen' | 'buiten'; prijsPerPersoon: number; duurInUren: number };

// const ACTIVITEITEN: Record<Stad, Activiteit[]> = {
//     Amsterdam: [
//         { naam: 'Rondvaart door de grachten', soort: 'buiten', prijsPerPersoon: 18, duurInUren: 1 },
//         { naam: 'Wetenschapsmuseum Nemo', soort: 'binnen', prijsPerPersoon: 22, duurInUren: 3 },
//         { naam: 'Fietstocht door het Vondelpark', soort: 'buiten', prijsPerPersoon: 12, duurInUren: 2 },
//     ],
//     Utrecht: [
//         { naam: 'Domtoren beklimmen', soort: 'buiten', prijsPerPersoon: 13, duurInUren: 1 },
//         { naam: 'Museum Speelklok', soort: 'binnen', prijsPerPersoon: 15, duurInUren: 2 },
//         { naam: 'Escaperoom De Werfkelder', soort: 'binnen', prijsPerPersoon: 25, duurInUren: 1 },
//         { naam: 'Suppen op de Kromme Rijn', soort: 'buiten', prijsPerPersoon: 20, duurInUren: 2 },
//     ],
//     Rotterdam: [
//         { naam: 'Euromast', soort: 'buiten', prijsPerPersoon: 19, duurInUren: 1 },
//         { naam: 'Markthal en foodtour', soort: 'binnen', prijsPerPersoon: 35, duurInUren: 3 },
//         { naam: 'Watertaxi door de haven', soort: 'buiten', prijsPerPersoon: 10, duurInUren: 1 },
//     ],
//     'Den Haag': [
//         { naam: 'Strandwandeling Scheveningen', soort: 'buiten', prijsPerPersoon: 0, duurInUren: 2 },
//         { naam: 'Mauritshuis', soort: 'binnen', prijsPerPersoon: 20, duurInUren: 2 },
//         { naam: 'Madurodam', soort: 'buiten', prijsPerPersoon: 21, duurInUren: 2 },
//     ],
//     Haarlem: [
//         { naam: 'Teylers Museum', soort: 'binnen', prijsPerPersoon: 17, duurInUren: 2 },
//         { naam: 'Stadswandeling langs de hofjes', soort: 'buiten', prijsPerPersoon: 8, duurInUren: 2 },
//     ],
// };

// // Reistijd in minuten met de trein. Met de auto is het 0,8 keer zo lang, met de fiets 3,5 keer.
// const TREIN: Record<string, number> = {
//     'Amsterdam-Utrecht': 27, 'Amsterdam-Rotterdam': 41, 'Amsterdam-Den Haag': 50, 'Amsterdam-Haarlem': 15,
//     'Utrecht-Rotterdam': 38, 'Utrecht-Den Haag': 40, 'Utrecht-Haarlem': 45,
//     'Rotterdam-Den Haag': 24, 'Rotterdam-Haarlem': 55, 'Den Haag-Haarlem': 40,
// };

// export const weer = tool({
//     description: 'Geeft de weersverwachting voor een stad op zaterdag of zondag.',
//     inputSchema: z.object({
//         stad: z.string().describe('De stad, bijvoorbeeld "Utrecht"'),
//         dag: z.enum(['zaterdag', 'zondag']),
//     }),
//     execute: async ({ stad, dag }) => {
//         const gevonden = vindStad(stad);
//         return { stad: gevonden, dag, ...WEER[gevonden][dag] };
//     },
// });

// export const activiteiten = tool({
//     description: 'Zoekt activiteiten in een stad, binnen, buiten of allebei. Geeft per activiteit de prijs per persoon en de duur.',
//     inputSchema: z.object({
//         stad: z.string().describe('De stad, bijvoorbeeld "Utrecht"'),
//         soort: z.enum(['binnen', 'buiten', 'allebei']),
//     }),
//     execute: async ({ stad, soort }) => {
//         const gevonden = vindStad(stad);
//         return ACTIVITEITEN[gevonden].filter((a) => soort === 'allebei' || a.soort === soort);
//     },
// });

// export const reistijd = tool({
//     description: 'Geeft de reistijd in minuten tussen twee steden, met de trein, de auto of de fiets.',
//     inputSchema: z.object({
//         van: z.string(),
//         naar: z.string(),
//         vervoer: z.enum(['trein', 'auto', 'fiets']),
//     }),
//     execute: async ({ van, naar, vervoer }) => {
//         const a = vindStad(van);
//         const b = vindStad(naar);
//         if (a === b) return { van: a, naar: b, vervoer, minuten: 0 };
//         const trein = TREIN[`${a}-${b}`] ?? TREIN[`${b}-${a}`];
//         const factor = vervoer === 'trein' ? 1 : vervoer === 'auto' ? 0.8 : 3.5;
//         return { van: a, naar: b, vervoer, minuten: Math.round(trein * factor) };
//     },
// });

// export const boekActiviteit = tool({
//     description: 'Boekt een activiteit voor een aantal personen. Alleen gebruiken als de gebruiker expliciet vraagt om te boeken.',
//     inputSchema: z.object({
//         stad: z.string(),
//         activiteit: z.string().describe('De naam van de activiteit, precies zoals activiteiten hem teruggeeft'),
//         aantalPersonen: z.number().int(),
//     }),
//     execute: async ({ stad, activiteit, aantalPersonen }) => {
//         const gevonden = vindStad(stad);
//         const a = ACTIVITEITEN[gevonden].find((x) => x.naam.toLowerCase() === activiteit.toLowerCase());
//         if (!a) throw new Error(`De activiteit "${activiteit}" bestaat niet in ${gevonden}.`);
//         return {
//             bevestiging: `DJ-${Math.floor(1000 + Math.random() * 9000)}`,
//             activiteit: a.naam,
//             stad: gevonden,
//             aantalPersonen,
//             totaalprijs: a.prijsPerPersoon * aantalPersonen,
//         };
//     },
// });

// export const tools = { weer, activiteiten, reistijd, boekActiviteit };
