## Antwoorden op de vragen

### 1. Ontwerp je agent

- welke taak je agent uitvoert voor de gebruiker, bijvoorbeeld "een avond uit plannen op basis van stemming en budget";

  > Mijn agent geeft op basis van wensen van de gebruiker (bv. spelersaantal, speelduur, ervaring, gewenste sfeer) suggesties voor een gezelschapsspel om te spelen. Dit kan een spel zijn dat reeds in bezit is, of een suggestie voor een nieuw spel om te kopen. Een nieuwe suggestie voor een spel kan indien de gebruiker dit wenst, worden toegevoegd aan de wensenlijst.

- drie tools, met per tool een naam, wanneer het model hem moet gebruiken, welke invoer hij krijgt en wat hij teruggeeft. Minimaal één tool verandert iets, zoals opslaan, boeken of versturen;

> 1. searchOwnedGame: deze tool wordt gebruikt als de gebruiker een geschikt spel zoekt om te spelen of specifiek vraagt naar spellen uit de eigen spellenkast. Bij een algemene zoekvraag heeft deze tool de voorkeur. Invoer: het gewenste spelersaantal en de maximale speelduur (beide zijn optioneel). Uitvoer: een lijst met spellen uit de eigen verzameling die voldoen aan de ingevulde zoekcriteria, inclusief de bijbehorende speleigenschappen. De agent beoordeelt zelf in hoeverre de spellen aansluiten bij de overige wensen van de gebruiker.

> 2. searchNewGame: deze tool wordt gebruikt als de gebruiker op zoek is naar een nieuw spel of als er geen passend spel in de eigen spellenkast is gevonden. De agent bepaalt zelf of deze tool nodig is, rekening houdend met de wensen van de gebruiker. Invoer: Het gewenste spelersaantal en de maximale speelduur (beide zijn optioneel). Uitvoer: Een lijst met spellen die de gebruiker nog niet bezit en die voldoen aan de meegegeven zoekcriteria, inclusief de bijbehorende spel-ID's en speleigenschappen. De agent beoordeelt zelf in hoeverre de spellen aansluiten bij de overige wensen van de gebruiker.

> 3. addToWishlist: deze tool wordt gebruikt als de gebruiker aangeeft een nieuw spel op te willen slaan in de wensenlijst. Invoer: ID van het desbetreffende spel. Uitvoer: een bevestiging als het spel succesvol is toegevoegd aan de wensenlijst.

- twee vragen van een gebruiker waarvoor je agent meerdere tools na elkaar nodig heeft.

> 1. Ik zoek een gezellig spel voor tien personen dat maximaal 30 minuten duurt. (searchOwnedGame → searchNewGame)
> 2. Zoek een muziekspel voor zes personen. Als ik er geen heb, zoek dan een nieuw spel en zet het op mijn wensenlijst. (searchOwnedGame → searchNewGame → addToWishlist)

- Waarom past een agent bij deze taak, en niet een vaste workflow?
  > De agent bepaalt zelf welke tools er nodig zijn en kan hiermee zelfstandig bepalen of het nodig is de eigen spellenkast te doorzoeken, nieuwe spellen te zoeken en/of een spel toe te voegen aan de wensenlijst. Een agent is in dit geval gebruiksvriendelijk, omdat deze o.b.v. de wensen van de gebruiker en de resultaten van eerdere toolaanroepen zelfstandig vervolgstappen kan bepalen. Zo kan de agent proactief naar nieuwe spelsuggesties zoeken als searchOwnedGame geen voldoende passende resultaten heeft opgeleverd, zonder dat de gebruiker hier expliciet om hoeft te vragen. Bij een vaste workflow zou ik de verschillende routes en beslismomenten vooraf moeten programmeren. Met een agent kan het model zelf bepalen welke tools in welke volgorde nodig zijn. Hierdoor kan de agent flexibel inspelen op verschillende gebruikersvragen en natuurlijker omgaan met de wensen van de gebruiker.

### 3. Meerdere stappen en foutscenario's

1. Wat gebeurde er toen je `isStepCount` te laag zette?
   > Toen ik isStepCount te laag zette, was dit onvoldoende om alle stappen binnen de loop te doorlopen. Bij maximaal twee stappen kon de agent alleen in de eigen spellenkast zoeken. Bij maximaal drie stappen kon de agent ook een nieuw spel vinden, maar kon deze het spel nog niet toevoegen aan de wensenlijst. Hiervoor was een extra bericht van de gebruiker nodig. Vier stappen bleken voldoende om de gebruikersvraag volledig af te handelen. Om de agent wat meer flexibiliteit te geven bij complexere gebruikersvragen, onverwachte toolresultaten of eventuele fouten, heb ik gekozen voor maximaal vijf stappen. De agent hoeft niet alle vijf de stappen te benutten en kan eerder stoppen wanneer de gebruikersvraag volledig is afgehandeld.
   > In theorie kan dan ook gekozen worden voor 6 of 10 stappen. Ik heb ervoor gekozen het maximale aantal stappen niet onnodig verder te verhogen. Hoewel een hoger maximum meer flexibiliteit biedt, geeft dit de agent ook meer ruimte om onnodige of herhaalde toolaanroepen uit te voeren. Dit kan leiden tot een langere responstijd en hogere kosten. Op basis van de huidige complexiteit van mijn applicatie en de uitgevoerde tests verwacht ik dat vijf stappen voldoende zijn. Mocht tijdens de verdere ontwikkeling blijken dat complexere gebruikersvragen meer stappen vereisen, dan kan ik dit maximum alsnog verhogen.
2. Welk foutscenario ga je bij de demo van je eindopdracht laten zien?
   > Bij de demo van mijn eindopdracht wil ik laten zien hoe de agent omgaat met een technische fout wanneer de externe spellendatabase niet beschikbaar is. Dit scenario is relevant voor mijn eindopdracht, omdat ik gebruik ga maken van een externe API die tijdelijk onbereikbaar kan zijn.
   > Ik wil hiermee aantonen dat de agent een fout zelfstandig kan verwerken, deze begrijpelijk communiceert aan de gebruiker en geen spelsuggesties verzint wanneer de benodigde gegevens niet beschikbaar zijn. Daarnaast blijft de applicatie functioneren en wordt de fout gelogd.
   > Tijdens de oefenopdracht heb ik dit gesimuleerd door een fout te veroorzaken in searchNewGame. De agent verwerkte de fout, legde begrijpelijk uit waarom er geen nieuwe spellen gevonden konden worden en verzon geen spelsuggesties. De applicatie bleef functioneren en de fout werd in de terminal gelogd.

### 4. Agentontwerp

Schrijf in je `README.md` een kort agentontwerp. Dit is een goede eerste versie voor het voorbereidingsdocument van je eindopdracht:

- de taak van je agent;
  > Mijn agent geeft op basis van de wensen van de gebruiker, zoals spelersaantal, speelduur, ervaring en gewenste sfeer, suggesties voor een geschikt gezelschapsspel.

> De agent bepaalt zelfstandig of het nodig is om in de eigen spellenkast te zoeken, nieuwe spellen te zoeken en/of een spel toe te voegen aan de wensenlijst. Hierdoor kan de agent flexibel inspelen op verschillende gebruikersvragen en de resultaten van eerdere toolaanroepen.

- je volledige agent-instructie, en welke regel het meeste effect had;
  > Kopie van de volledige instructie:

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

> De volgende instructie had tijdens het testen een duidelijk effect op het gedrag van de agent:

Als de gebruiker een spel wil toevoegen aan de wensenlijst en het spel-ID nog niet bekend is uit eerdere toolresultaten, gebruik dan eerst searchNewGame. Verzin nooit zelf een spel-ID.

> Tijdens de eerste test genereerde de agent zelfstandig een onjuist spel-ID, waardoor het toevoegen van Azul aan de wensenlijst mislukte. Na het aanpassen van de instructies gebruikte de agent eerst searchNewGame om het juiste spel-ID op te halen en vervolgens addToWishlist.

- een tabel met je tools: naam, wat hij doet, en wanneer het model hem gebruikt;

## Tools

| Naam              | Wat doet de tool?                                                                                                                                       | Wanneer gebruikt de agent de tool?                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `searchOwnedGame` | Zoekt in de eigen spellenkast op basis van het gewenste spelersaantal en de maximale speelduur. Geeft passende spellen met hun speleigenschappen terug. | Wanneer de gebruiker een spel zoekt om te spelen of specifiek naar spellen uit de eigen collectie vraagt.                                             |
| `searchNewGame`   | Zoekt naar nieuwe spellen die de gebruiker nog niet heeft. Geeft passende spellen met hun spel-ID's en speleigenschappen terug.                         | Wanneer de eigen spellenkast onvoldoende passende resultaten oplevert, de gebruiker een nieuw spel zoekt of een spel-ID nodig is voor de wensenlijst. |
| `addToWishlist`   | Voegt een spel toe aan de wensenlijst, na een controle of het hier nog niet op staat. Geeft terug of de toevoeging is gelukt.                           | Wanneer de gebruiker aangeeft een spel te willen toevoegen aan de wensenlijst door expliciet toestemming hiervoor te hebben gegeven met "approval".   |

- je keuzes voor `stopWhen`, `prepareStep` en `toolApproval`, en waarom;

> stopWhen

Ik heb gekozen voor maximaal vijf stappen:

Tijdens het testen bleek dat twee en drie stappen onvoldoende waren om een uitgebreide gebruikersvraag volledig af te handelen. Vier stappen bleken wel voldoende voor het geteste scenario.

Ik heb gekozen voor vijf stappen om de agent extra flexibiliteit te geven bij complexere gebruikersvragen en eventuele fouten.

Een hoger maximum geeft de agent meer ruimte, maar kan ook leiden tot onnodig of herhaald gebruik van een tool, langere responstijden en hogere kosten. Op basis van de huidige complexiteit van mijn applicatie en de uitgevoerde tests verwacht ik dat vijf stappen voldoende zijn. De agent hoeft niet alle vijf de stappen te benutten en kan eerder stoppen.

> prepareStep

Met prepareStep schakel ik tijdens de laatste toegestane stap alle tools uit. Hierdoor kan de laatste toegestane stap gebruikt worden voor een afrondend antwoord aan de gebruiker. Tijdens de overige stappen bepaalt de agent zelfstandig welke tools nodig zijn.

> toolApproval

Voor addToWishlist is gebruikersgoedkeuring vereist. De zoektools lezen uitsluitend gegevens uit, terwijl addToWishlist ook gegevens verandert. Daarom wil ik dat de gebruiker eerst toestemming moet geven.

- hoe fouten worden afgehandeld;

| Situatie                        | Foutafhandeling                                                                                                                    |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Geen passende spellen gevonden  | De agent geeft aan dat er geen spellen zijn gevonden die aan de wensen voldoen en of de zoekwensen aangepast mogen worden.         |
| Technische toolfout             | De fout wordt gelogd en de agent legt begrijpelijk uit waarom de zoekopdracht niet uitgevoerd kan worden.                          |
| Onduidelijke gebruikersvraag    | De agent vraagt om extra informatie voordat hij een tool gebruikt.                                                                 |
| Ongeldige invoer                | Het Zod-schema valideert de invoer. De agent kan op basis van de foutmelding opnieuw een toolaanroep uitvoeren met geldige invoer. |
| Ongeldig spel-ID                | De tool controleert of het spel bestaat voordat het aan de wensenlijst wordt toegevoegd.                                           |
| Dubbele toevoeging              | De tool controleert of het spel al op de wensenlijst staat en voorkomt dubbele toevoegingen.                                       |
| Gebruikersgoedkeuring geweigerd | De wijziging wordt niet uitgevoerd en de agent koppelt dit terug aan de gebruiker.                                                 |

- een tabel met je geteste vragen en foutscenario's: wat je verwachtte, welke stappen de agent zette, en of het klopte.

## Testresultaten

| Gebruikersvraag                                                                                                    | Verwachting                                                                                        | Stappen en resultaat                                                                                                                                                             | Kloppend?    |
| ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| Ik zoek een spel uit mijn eigen spellenkast voor vier personen dat maximaal 15 minuten duurt.                      | Een passend spel uit de eigen verzameling vinden.                                                  | searchOwnedGame → eindantwoord. Ligretto gevonden.                                                                                                                               | Ja           |
| Ik zoek een gezellig spel voor tien personen dat maximaal 30 minuten duurt.                                        | Eerst in de eigen verzameling zoeken en als er geen spel gevonden wordt, in nieuwe spellen zoeken. | searchOwnedGame → searchNewGame → eindantwoord. HITSTER, UNO en 30 Seconds gevonden.                                                                                             | Ja           |
| Zoek een muziekspel voor zes personen. Als ik er geen heb, zoek dan een nieuw spel en zet het op mijn wensenlijst. | Alle drie de tools gebruiken en om goedkeuring vragen.                                             | searchOwnedGame → searchNewGame → addToWishlist → goedkeuring → eindantwoord. HITSTER toegevoegd.                                                                                | Ja           |
| Zoek HITSTER en voeg het toe aan mijn wensenlijst. Goedkeuring geweigerd.                                          | HITSTER wordt niet toegevoegd aan de wensenlijst.                                                  | searchNewGame → foutmelding → searchNewGame → addToWishlist → weigering → eindantwoord. De agent herstelt zelfstandig de invoerfout. Er wordt geen nieuwe toevoeging uitgevoerd. | Ja           |
| Ik zoek een spel voor 20 personen dat maximaal 5 minuten duurt.                                                    | Beide zoektools gebruiken en aangeven dat er geen passende spellen zijn.                           | searchOwnedGame → searchNewGame → eindantwoord. Geen spellen gevonden. De agent vraagt of de wensen aangepast kunnen worden.                                                     | Ja           |
| Ik zoek een nieuw spel voor tien personen (technische fout gesimuleerd).                                           | De technische fout verwerken en begrijpelijk communiceren.                                         | searchNewGame → tool-error → eindantwoord. De applicatie blijft werken.                                                                                                          | Ja           |
| Ik wil iets leuks.                                                                                                 | Een gerichte vervolgvraag stellen.                                                                 | Direct een vervolgvraag gesteld, zonder tools aan te roepen.                                                                                                                     | Ja           |
| Voeg Azul toe aan mijn wensenlijst (voor aanpassing van de instructie).                                            | Eerst het juiste spel-ID opzoeken.                                                                 | addToWishlist met ongeldig ID. De tool voorkomt de toevoeging, maar de agent kiest niet de juiste stappen.                                                                       | Gedeeltelijk |
| Voeg Azul toe aan mijn wensenlijst (na aanpassing van de instructie).                                              | Het juiste spel-ID ophalen en een dubbele toevoeging voorkomen.                                    | searchNewGame → addToWishlist → goedkeuring → eindantwoord. De agent meldt dat Azul al op de wensenlijst staat.                                                                  | Ja           |

## Opdrachtbeschrijving

In de les heb je geëxperimenteerd met een agent die een dagje uit plant, en je hebt gezien dat de vacaturebot uit de vorige lessen eigenlijk al een agent was: een model dat in een loop tools aanroept en zelf beslist wat de volgende stap is. In deze opdracht bouw je een kleine agent voor je eigen eindopdracht. De eindopdracht vraagt een agent-based flow die met `stopWhen` zelfstandig meerdere stappen zet, en bij de verdediging moet je het ontwerp van je agent kunnen uitleggen. Daar werk je nu naartoe.

Gebruik het oefenproject `agent-oefening-dagjeuit` als sjabloon: kopieer het, en vervang de tools en de instructie door die van jouw casus. Je tools mogen verzonnen gegevens teruggeven, net als in de dagjeuit-planner. Zo werk je alleen aan de agent, zonder Next.js en database.

Wil je verder? Dan mag je je agent ook direct in je eigen Next.js-applicatie bouwen, met een `ToolLoopAgent` in een eigen bestand en `createAgentUIStreamResponse` in je chatroute. De uitwerking van de vacaturebot laat zien hoe dat eruitziet (`src/lib/agent/vacatureAgent.ts` en `src/app/api/chat/route.ts`).

Gebruik de officiële documentatie als uitgangspunt:

- [Vercel AI SDK-documentatie: Building Agents](https://ai-sdk.dev/docs/agents/building-agents)
- [Vercel AI SDK-documentatie: Loop Control](https://ai-sdk.dev/docs/agents/loop-control)
- [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents)

Probeer niet alleen de code werkend te krijgen, maar ook te begrijpen wat je doet. Kom je dingen tegen die je niet begrijpt? Zoek direct op wat het is en wat het doet.

### 1. Ontwerp je agent

Schrijf eerst op, voordat je code schrijft:

- welke taak je agent uitvoert voor de gebruiker, bijvoorbeeld "een avond uit plannen op basis van stemming en budget";
- drie tools, met per tool een naam, wanneer het model hem moet gebruiken, welke invoer hij krijgt en wat hij teruggeeft. Minimaal één tool verandert iets, zoals opslaan, boeken of versturen;
- twee vragen van een gebruiker waarvoor je agent meerdere tools na elkaar nodig heeft.

> **Beantwoord de volgende vraag voordat je verdergaat:**
>
> Waarom past een agent bij deze taak, en niet een vaste workflow?

### 2. Bouw de tools en de agent

- Bouw je drie tools met `tool()`, een duidelijke `description` en een `inputSchema`.
- Maak een `ToolLoopAgent` met een agent-instructie, je tools en een eigen `stopWhen`.
- Laat de tool die iets verandert eerst goedkeuren door de gebruiker, met `toolApproval`.
- Log na elke stap welke tools de agent kiest, met `onStepEnd`, zoals in het oefenproject.

### 3. Meerdere stappen en foutscenario's

Zorg dat je agent de twee vragen uit onderdeel 1 oplost door zelf meerdere tools na elkaar te kiezen:

- Zet in de instructie dat het model bij een vraag met meerdere delen meerdere tools gebruikt. Zet bij een tool ook wat hij wél teruggeeft, zodat het model weet wanneer het nog verder moet zoeken.
- Kies een `isStepCount` die past bij je taken.
- Geef in `prepareStep` in de laatste stap geen tools mee, zodat het model altijd afsluit met een antwoord.

Test daarna drie foutscenario's, en zorg dat je agent zich er netjes bij gedraagt: een tool vindt niets, een tool geeft een fout, en de vraag van de gebruiker is onduidelijk.

Test elke vraag in een nieuw gesprek, en kijk in de terminal welke stappen je agent zet.

> **Beantwoord daarna de volgende vragen:**
>
> 1. Wat gebeurde er toen je `isStepCount` te laag zette?
> 2. Welk foutscenario ga je bij de demo van je eindopdracht laten zien?

### 4. Agentontwerp

Schrijf in je `README.md` een kort agentontwerp. Dit is een goede eerste versie voor het voorbereidingsdocument van je eindopdracht:

- de taak van je agent;
- je volledige agent-instructie, en welke regel het meeste effect had;
- een tabel met je tools: naam, wat hij doet, en wanneer het model hem gebruikt;
- je keuzes voor `stopWhen`, `prepareStep` en `toolApproval`, en waarom;
- hoe fouten worden afgehandeld;
- een tabel met je geteste vragen en foutscenario's: wat je verwachtte, welke stappen de agent zette, en of het klopte.

### Extra uitdaging

- Bouw je agent in je eigen Next.js-applicatie, met je echte API of database.
- Bouw een vaste reeks stappen als workflow-tool, zoals `vergelijkVacatures` in de vacaturebot.
- Maak een eigen stopconditie, bijvoorbeeld op een maximum aantal tokens per vraag.
- Bouw een workflow waarin een tweede aanroep van het model het resultaat van de eerste beoordeelt, en bij een lage score één verbeterronde (evaluator-optimizer).

### Inleveren

Lever de link naar de repository in met jouw werkende agent. In de `README.md` staan je ontwerp uit onderdeel 1, je antwoorden op de drie vragen en je agentontwerp uit onderdeel 4.

**Let op:** lever je API-keys nooit in. Neem ze niet op in je broncode, README.md, screenshots of Git-repository. De applicatie moet de sleutels uit `.env.local` lezen.
