# Spyiconic

Skin e script del forum **Spyiconic** (spyiconicprove.forumfree.it), un GDR play by forum spy-fi in stile
anni Duemila: **Velvet City**, l'agenzia **ANGEL** e il suo quartier generale **The Halo**, nascosto sotto
le gallerie del Seraph Mall. Missioni segrete, lusso, rivalita' e identita' sotto copertura, con personaggi
originali (giovani adulti). Ispirazioni: Totally Spies!, Charlie's Angels, Deadly Class, Nikita.

Il motore (barra in alto, pannelli, Identita' con piu' agenti per account, "Chi scrive?", Tocca a te,
calendario delle giocate, schede, profilo, il Compact) deriva da quello di Incantatio, Excelsior e
Oltre la Foschia; identita' grafica, homepage, dossier, sistema di gioco e funzioni sono nuovi.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `spy-boot.js` | Avvio: dati salvati, tema Missione/Copertura, ingresso riservato (il camerino 7 del Seraph Mall) | Riquadro "in cima", per primo |
| `spy.css` | Tutta la grafica del forum (Missione e Copertura), homepage compresa | Riquadro "in cima" |
| `spy.js` | Tutti gli script | Riquadro "in cima" |
| `forumfree/` | Il codice da incollare nei riquadri di ForumFree e in "Colori e stili" | - |

`forumfree/colori-e-stili.css` e' una base di emergenza: vale solo se i file di GitHub non arrivano e
nelle pagine di errore ("Segnale perso"), dove ForumFree non carica i riquadri HTML.

## L'identita'

- **Missione** (notte, predefinito): nero melanzana, vetro scuro, cromo e rosa shocking, con la griglia
  rosa di un sistema operativo Y2K sopra lo skyline di Velvet City. **Copertura** (giorno): lavanda perla,
  finestre bianche con le barre lilla. Il pulsante con gli occhiali da sole, in alto a destra, cambia tema.
- Ogni riquadro e' una **finestra di ANGEL OS**: barra con il titolo in pixel e i tre pallini.
- Le sezioni sono **file con l'anteprima**: foto in bianco e nero con la tinta rosa-viola, a colori quando le guardi.
- Chi scrive porta il **tesserino** appeso al cordino, con l'ologramma che scorre sul ritratto.
- Caratteri: Unbounded (titoli), Bodoni Moda (eleganza e citazioni), Manrope (testo), Space Mono (dati),
  Silkscreen (barre delle finestre), Nothing You Could Do (il post-it).
- Foto da Unsplash; ali, aureola, telefono a conchiglia, mappa e simboli degli archetipi sono disegnati in codice.

## La homepage

Lo skyline rosa sull'acqua con i brillantini, il **telefono che squilla** (rispondendo si apre il briefing
per le nuove reclute), il post-it, il **ticker delle voci** di Velvet City; le finestre di stato (l'ora e il
cielo di Velvet City, il **livello di allerta**, la **Velvet List**, gli agenti in linea); le ultime
trasmissioni, il briefing e gli handler di turno; la **mappa operativa** con un segnaposto per ogni quartiere;
il **conteggio degli agenti per archetipo** e gli ultimi arrivi.

Nel riquadro homepage: `data-spy-alert="3"` (allerta da 1 a 5) e `data-spy-list="47/12"` (nomi sulla
Velvet List / gia' decriptati). L'ora e il meteo sono quelli della costa del Pacifico (Open-Meteo, senza chiavi).

## Il sistema: Protocollo Angel

Regolamento casalingo basato su **Blades in the Dark** (Forged in the Dark).

- **Tre attributi, dodici azioni** da 0 a 4: *Stile* (Incantare, Recitare, Intuire, Imporsi), *Ingegno*
  (Hackerare, Indagare, Congegnare, Osservare), *Azione* (Combattere, Acrobazie, Guidare, Infiltrarsi).
- **Pressione** da 0 a 9, **Esposizione** della copertura da 0 a 4, fino a quattro **Cicatrici**.
- **Archetipi**: Face, Glitch, Ghost, Striker, Driver, Gadget, Mastermind (`VILL` in `spy.js`).

## Le schede

Una scheda e' il primo messaggio di una discussione in Dossier approvati (o in revisione), con righe
`Campo: valore`. Campi letti: Nome, Nome in codice, Ritratto, Volto, Archetipo, Ruolo, Grado, Copertura,
Eta', Residenza, Squadra, Handler, Sfogo, le dodici azioni, Pressione, Esposizione, Cicatrici, Talenti,
Gadget, Citazione, Interpretato da, Moodboard. Parti del racconto (in grassetto): Aspetto, Carattere,
Storia, Copertura, Legami, Moodboard.

Ogni account puo' avere fino a **6 agenti** (`pgLimit` in `WG_CONFIG`).

## Aggiornare

I file arrivano al forum tramite jsDelivr con il codice di un commit fisso (per esempio `@1a2b3c...`).
Una modifica qui diventa visibile sul forum solo quando si scrive il codice del nuovo commit nel riquadro
"in cima" di ForumFree (quattro volte).

## Regole

- Solo codice: niente immagini o file pesanti in questo progetto.
- Niente password, chiavi o dati privati: il progetto e' pubblico.
- Le pubblicita' e i crediti di ForumFree non vengono toccati.
- Nessun marchio, logo o personaggio di Totally Spies!, Charlie's Angels o altre opere: tutto e' originale.
- Protocollo Angel: basato su Blades in the Dark (One Seven Design, John Harper), licenza Creative Commons
  Attribuzione 3.0 (http://creativecommons.org/licenses/by/3.0/). Testi scritti con parole nostre.
- Foto da Unsplash (licenza Unsplash).

Codice di Skylark. Tutti i diritti riservati.
