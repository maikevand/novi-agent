## Antwoorden op de vragen

### 1. Ontwerp je agent

- welke taak je agent uitvoert voor de gebruiker, bijvoorbeeld "een avond uit plannen op basis van stemming en budget";

  > Mijn agent geeft op basis van wensen van de gebruiker (bv. spelersaantal, speelduur, ervaring, gewenste sfeer) suggesties voor een gezelschapsspel om te spelen. Dit kan een spel zijn dat reeds in bezit is, of een suggestie voor een nieuw spel om te kopen. Een nieuwe suggestie voor een spel kan indien de gebruiker dit wenst, worden toegevoegd aan de wensenlijst.

- drie tools, met per tool een naam, wanneer het model hem moet gebruiken, welke invoer hij krijgt en wat hij teruggeeft. Minimaal één tool verandert iets, zoals opslaan, boeken of versturen;

> 1. searchOwnedGame: deze tool wordt gebruikt als de gebruiker een geschikt spel zoekt om te spelen of specifiek vraagt naar spellen uit de eigen spellenkast. Bij een algemene zoekvraag heeft deze tool de voorkeur. Invoer: spelvoorkeuren van de gebruiker. Uitvoer: spelsuggestie uit de eigen collectie, eventuele alternatieven die gedeeltelijk aan de criteria voldoen en informatie in hoeverre deze spellen aansluiten bij de wensen.
> 2. searchNewGame: deze tool wordt gebruikt als de gebruiker op zoek is naar een nieuw spel of als er geen passend spel in de eigen spellenkast is gevonden. De agent bepaalt zelf of deze tool nodig is, rekening houdend met de wensen van de gebruiker. Invoer: spelvoorkeuren van de gebruiker. Uitvoer: suggestie van een nieuw spel dat de speler kan kopen en aansluit bij de aangegeven wensen.
> 3. addToWishlist: deze tool wordt gebruikt als de gebruiker aangeeft een nieuw spel op te willen slaan in de wensenlijst. Invoer: ID van het desbetreffende spel. Uitvoer: een bevestiging als het spel succesvol is toegevoegd aan de wensenlijst.

- twee vragen van een gebruiker waarvoor je agent meerdere tools na elkaar nodig heeft.

> 1. Kun je een spel voor 6 personen vinden dat maximaal 30 minuten duurt? Kijk eerst in mijn eigen spellenkast en zoek eventueel een nieuw spel als ik niets passends heb (afhankelijk van de uitkomst van searchOwnedGame wordt bepaald of ook searchNewGame nodig is).
> 2. Zoek een nieuw coöperatief spel dat je met z'n tweeën kan spelen en dat ongeveer 45 minuten duurt. Voeg de beste suggestie direct toe aan mijn wensenlijst (searchNewGame om een nieuw spel te zoeken en addToWishlist om de beste suggestie op te slaan).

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
