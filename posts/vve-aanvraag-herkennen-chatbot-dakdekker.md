---
title: "VvE-aanvragen herkennen in je chat"
slug: vve-aanvraag-herkennen-chatbot-dakdekker
date: "2026-12-16"
excerpt: "Een VvE-aanvraag lijkt in de chat op elke andere vraag. Zo laat je je chatbot hem herkennen met 3 vragen, en waarom die aanvraag een eigen route krijgt."
image: "/images/blog/vve-aanvraag-herkennen-chatbot-dakdekker.jpg"
authorSlug: "tim-van-der-lee"
tags: ["Chatbot", "Klantreis"]
cluster: "chatbot"
---

"Goedemiddag, ik schrijf namens de VvE van ons complex. Er zijn klachten over vocht op de bovenste verdieping en we willen graag dat iemand naar de daken kijkt." Dat bericht komt binnen in dezelfde chat waarin een uur eerder iemand vroeg of je een losse dakpan kunt terugleggen. Behandelt je chatbot ze hetzelfde, dan krijgt de VvE een tijdslot voor donderdag en een vraag om vooraf te betalen. En dan hoor je er nooit meer iets van.

Een VvE-aanvraag herkennen is geen detail. Het is het verschil tussen 1 dak voor 1 klant en meerdere daken voor meerdere jaren. Een VvE beslist langzamer, via een bestuur of een vergadering, maar wie eenmaal het vertrouwen heeft, krijgt vaak het onderhoud van het hele complex. Zo'n aanvraag hoort niet in dezelfde chatflow als een particuliere lekkage.

**In het kort:**

- Een VvE-aanvraag lijkt in de eerste zin vaak op een gewone vraag. De woorden "namens", "complex", "bestuur" of "beheerder" verraden hem.
- Laat je bot 3 vragen stellen die het onderscheid maken: voor wie, om hoeveel daken of woningen, en wie beslist.
- Bij een complex vraagt de bot 8 extra dingen uit, waaronder het aantal woningen, de rol van de contactpersoon en de datum van de volgende vergadering.
- Een VvE wil geen tijdslot maar een gesprek. Laat de bot een terugbelmoment met jou plannen, niet een inspectie.
- Zet VvE-aanvragen in je CRM in een eigen route, met de vergaderdatum als belangrijkste veld.

## Waarom een VvE-aanvraag anders binnenkomt

Een particulier heeft een probleem en wil het opgelost hebben. Een VvE heeft ook een probleem, maar moet eerst intern overeenstemming bereiken voordat er iets gebeurt. Dat zie je terug in hoe de aanvraag binnenkomt.

### Wie er typt

Achter een VvE-aanvraag zit zelden de eigenaar van het dak. Het is een van deze 4 mensen:

1. **Een bestuurslid**, vaak de voorzitter of de penningmeester, die het namens de rest regelt.
2. **Een professionele beheerder**, die voor tientallen VvE's tegelijk werkt.
3. **Een lid van de technische commissie**, als het complex groot genoeg is om er een te hebben.
4. **Een bewoner** met een klacht, die nog niet weet dat de VvE de opdracht moet geven.

Elk van hen heeft een andere route nodig. Het bestuurslid wil een offerte die hij in de vergadering kan laten zien. De beheerder wil snel een aanbod in een vaste vorm. De bewoner moet eerst horen dat het dak meestal van de VvE is.

### Wat er anders is aan de opdracht

Een VvE-opdracht verschilt op 4 punten van een particuliere klus:

- **Meerdere daken tegelijk**, vaak platte daken op een of meer gebouwen.
- **Een langere beslissing**: een bestuur besluit, of de algemene ledenvergadering.
- **Een meerjarenblik**: veel VvE's werken met een onderhoudsplan voor 10 jaar of langer.
- **Een vaste relatie**: wie het eerste werk goed doet, krijgt vaak ook het volgende.

Een [ai chatbot voor dakdekkers](/chatbot) die dit niet herkent, stuurt al deze aanvragen door dezelfde flow. Dat gaat bij een particulier goed en bij een VvE mis.

## De drie vragen die het onderscheid maken

Je kunt een bot laten zoeken naar woorden, en dat helpt. Maar de zekerste manier is gewoon vragen. Laat de bot vroeg in het gesprek deze 3 vragen stellen, zodra er een signaal is dat het meer dan 1 woning kan zijn.

### Vraag 1: "Vraagt u dit aan voor uzelf, voor een VvE of voor een bedrijf?"

Dit is de splitsing. Kiest de klant "voor mezelf", dan gaat de bot door met de gewone flow. Kiest hij "VvE" of "bedrijf", dan schakelt de bot over naar de zakelijke route. Stel deze vraag als keuze met 3 knoppen. Dat is sneller dan typen, en de klant kan zich niet vergissen.

### Vraag 2: "Om hoeveel woningen of daken gaat het?"

Een kleine VvE van 4 bovenwoningen is iets anders dan een complex met 60 appartementen en 3 platte daken. Met dit antwoord weet je meteen hoe groot de klus kan worden, en of je hem zelf aankunt.

### Vraag 3: "Wie beslist over de opdracht, en wanneer?"

Deze vraag wordt makkelijk overgeslagen, en het is de belangrijkste voor je opvolging. Is het een bestuurslid dat zelf mag beslissen, of moet het langs de ledenvergadering? En wanneer is die? Het antwoord bepaalt of je volgende week een offerte moet sturen of over 3 maanden.

### De signalen waar de bot op let

Voordat de bot de 3 vragen stelt, moet hij een reden hebben. Deze signalen in het eerste bericht zijn genoeg:

| Signaal | Voorbeeld in de chat | Route |
|---|---|---|
| Namens iemand | "namens de VvE" | Zakelijk |
| Meer dan 1 woning | "ons complex", "de flat" | 3 vragen |
| Een rol | "als penningmeester" | Zakelijk |
| Een beheerder | "wij beheren het pand" | Zakelijk |
| Een plan | "ons onderhoudsplan" | Zakelijk |
| Appartement met lekkage | "lekt bij mij boven" | Spoed + VvE-vraag |

## Wat je bij een complex extra uitvraagt

Is duidelijk dat het om een VvE of een zakelijke klant gaat, dan verandert de uitvraag. De bot plant nu geen afspraak, maar verzamelt wat jij nodig hebt voor een goed eerste gesprek. Dit zijn de 8 dingen:

1. **De naam van de VvE of het bedrijf**, zoals die op de stukken staat.
2. **Het adres of de adressen**, want een complex kan meerdere gebouwen hebben.
3. **Het aantal woningen en bouwlagen.**
4. **Het soort daken en ruwweg de oppervlakte**, als de klant dat weet.
5. **Wanneer er voor het laatst aan de daken gewerkt is**, en door wie.
6. **Of er een onderhoudsplan is**, en wanneer dat voor het laatst is bijgewerkt.
7. **De naam en rol van de contactpersoon**, plus eventueel de beheerder.
8. **De termijn**: wanneer moet er iets liggen, en wanneer is de volgende vergadering?

De bot hoeft niet alles te krijgen. Weet de klant iets niet, dan noteert de bot "onbekend" en gaat door. Liever 6 van de 8 antwoorden dan een klant die halverwege afhaakt omdat hij het bouwjaar van het dak moet opzoeken.

### Voorbeeld: hoe de bot overschakelt

> **Klant:** "We hebben als VvE last van lekkage bij 2 bovenwoningen."
>
> **Bot:** "Dank u. Omdat het om een VvE gaat, stel ik een paar andere vragen dan normaal, zodat de dakdekker goed voorbereid contact met u opneemt. Om hoeveel woningen gaat het in totaal?"
>
> **Klant:** "24 appartementen, 1 plat dak."
>
> **Bot:** "En wie beslist er over de opdracht: het bestuur, of de ledenvergadering?"

De bot legt uit waarom hij andere vragen stelt. Dat voelt voor de klant als serieus genomen worden, niet als een formulier.

### De bewoner met lekkage in een appartement

Een bijzonder geval: een bewoner meldt een lekkage van boven. Dat is spoed, en die behandel je ook zo. Maar laat de bot erbij vragen of het om een appartement gaat. Zo ja, dan is het dak meestal gemeenschappelijk, en moet de VvE de opdracht geven en betalen. Laat de bot dat vriendelijk uitleggen en vragen wie het bestuur of de beheerder is. Zo voorkom je dat je werk doet voor iemand die de rekening niet kan of mag betalen. Hoe je spoed in de chat verder afhandelt, staat in [de WhatsApp-chatbot bij storm en lekkage](/blog/whatsapp-chatbot-dakdekker-storm-lekkage).

## De opvolging loopt over maanden, niet dagen

![De opvolging loopt over maanden, niet dagen](/images/blog/vve-aanvraag-herkennen-chatbot-dakdekker-2.jpg)

Bij een particulier is een aanvraag na 2 weken vaak koud. Bij een VvE is dat normaal. Het bestuur moet overleggen, misschien een tweede offerte opvragen en het op de agenda van de vergadering zetten. Je opvolging moet daarop passen.

### Wat de bot aan het eind van het gesprek doet

De bot plant geen inspectie, maar een terugbelmoment met jou, binnen 1 of 2 werkdagen. In de bevestiging staat:

- Wat de klant heeft opgegeven, zodat hij een fout kan herstellen
- Wanneer jij contact opneemt
- Wat de volgende stap is: een gesprek, dan een inspectie van alle daken, dan een offerte

### Jouw ritme daarna

Na het eerste gesprek verloopt de opvolging volgens een vast ritme:

1. **Week 1:** gesprek en inspectieafspraak voor alle daken tegelijk.
2. **Week 2 tot 3:** rapport en offerte, in een vorm die het bestuur kan doorsturen naar de leden.
3. **2 weken voor de vergadering:** een kort bericht of er nog vragen zijn, zodat jouw offerte bovenop ligt.
4. **1 week na de vergadering:** vragen hoe het besluit is gevallen.
5. **Na oplevering:** een vast moment voor de volgende inspectie, bijvoorbeeld over een jaar.

Na de oplevering is een referentie van het bestuur goud waard bij de volgende VvE. Hoe je die vraagt zonder dat het ongemakkelijk wordt, lees je in [reviews van een VvE of vastgoedbeheerder](/blog/reviews-vve-vastgoedbeheerder-dakdekker).

## Wat je in je CRM apart wilt zien

Een VvE-aanvraag die tussen de particuliere aanvragen staat, verdwijnt. Na 3 weken staat hij onderaan je lijst, en tegen de tijd dat de vergadering is, ben je hem vergeten. Geef VvE's en zakelijke klanten daarom een eigen route in je [crm voor dakdekkers](/crm).

### De velden die ertoe doen

Naast de 8 antwoorden uit de chat wil je per VvE deze 4 dingen kunnen zien:

1. **De vergaderdatum.** Dit is het belangrijkste veld. Je opvolging hangt eraan.
2. **Meerdere contactpersonen**, met hun rol: voorzitter, penningmeester, beheerder. Besturen wisselen, en dan wil je weten wie er nu over gaat.
3. **De daken als aparte regels**, met per dak het soort, de oppervlakte en het laatste onderhoud.
4. **De status van je offerte**: verstuurd, besproken, akkoord of afgewezen, met de reden.

### Herinneringen die vanzelf lopen

Koppel aan de vergaderdatum 2 herinneringen: 2 weken ervoor en 1 week erna. Dan hoef je het niet te onthouden. Wordt de opdracht gegund, zet dan na oplevering meteen een herinnering voor de volgende inspectie. Zo wordt 1 VvE-aanvraag een vaste klant.

Belt een beheerder liever dan dat hij chat, dan kan dezelfde uitvraag telefonisch. Een [ai telefonist voor dakdekkers](/voice-ai) stelt dezelfde 3 vragen en zet het antwoord in dezelfde route.

## Veelgestelde vragen

### Kan een chatbot een VvE-aanvraag echt herkennen?

Aan de woorden alleen niet altijd. Daarom laat je de bot bij elk signaal 1 simpele vraag stellen: "voor uzelf, voor een VvE of voor een bedrijf?" Dat antwoord is zeker, en het kost de klant 1 klik.

### Moet ik VvE's een andere prijs geven in de chat?

Laat de bot bij een VvE geen prijs noemen. Een complex is te verschillend voor een bandbreedte, en het bestuur verwacht een offerte op maat. De bot zegt wanneer jij contact opneemt.

### Wat als een bewoner zelf een reparatie wil laten doen aan het dak van een appartement?

Laat de bot uitleggen dat het dak in een appartementencomplex meestal van de VvE is, en dat het bestuur of de beheerder de opdracht moet geven. Bij spoed kun je wel komen, maar spreek vooraf af wie betaalt.

### Hoe vaak komen VvE-aanvragen binnen via de chat?

Dat verschilt sterk per regio en per site. Tel het zelf: zet de keuzevraag een maand aan en kijk hoeveel aanvragen de zakelijke route kiezen. Dan weet je of een eigen pagina voor VvE's de moeite waard is.

### Kan ik een beheerder met meerdere VvE's als 1 klant zien?

Ja, en dat is slim. Leg de beheerder vast als contactpersoon bij elke VvE die hij beheert. Doe je het bij 1 complex goed, dan vraagt hij je vaak ook voor de andere.

## Conclusie: één chat, twee routes

Een particuliere aanvraag en een VvE-aanvraag komen binnen in dezelfde chat, maar vragen een totaal andere aanpak. De particulier wil snel een moment, de VvE wil een goed voorbereid gesprek en een offerte die het bestuur kan doorsturen. Met 3 vragen herkent je bot het verschil, met 8 extra vragen bereidt hij het gesprek voor, en met een eigen route in je CRM vergeet je de VvE niet als de vergadering pas over 3 maanden is.

Wil je weten waar je site nu aanvragen laat liggen? Doe een [gratis ai scan voor dakdekkers](/gratis-scan): je krijgt een cijfer op vindbaarheid, conversie, AI-vindbaarheid en lokale signalen. Meer opdrachten, minder gedoe.
