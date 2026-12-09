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

## L'identita' (v5, noir)

- Ispirazione: Nikita, Deadly Class, Charlie's Angels, con il taglio cinematografico di Excelsior.
  **Missione** (scuro, predefinito): nero e grigi come una pellicola, grana, pioggia sulla citta'.
  **Copertura** (chiaro): carta bianca, barre nere. Un solo colore, il **cremisi**. L'app Tema del telefono cambia tema.
- Foto in bianco e nero (i ritratti prendono colore quando li guardi), angoli vivi, angolini rossi sui fascicoli.
- Caratteri: Oswald (titoli), Bodoni Moda (eleganza e citazioni), Manrope (testo), Space Mono (etichette e dati),
  Special Elite (appunti battuti a macchina).
- Il colore si cambia in un punto solo: `css/8-noir.css` (variabili) e la funzione `noir()` di `build.py`, che
  converte i rosa del vecchio tema in cremisi o grigi e gli azzurri in acciaio.
- **Tornare alla versione rosa (v4.4)**: rimettere il commit `2a42663071130f80ee784dddde21a88bd6b8fe87` nel
  riquadro "in cima" di ForumFree (quattro volte). I sorgenti della v4.4 sono nella cronologia del progetto.
- Il menu e' un **telefono a conchiglia** in basso a destra (Alt+M), ora nero: app per sezioni, Linea aperta
  (la tagboard come chat), Messaggi (il Messenger vestito da SMS), Notifiche, Discussioni, Tocca a te,
  Identita', Utenti, Cerca, Account, Tema.

## La homepage

Lo skyline rosa con i brillantini, il **telefono che squilla** (il briefing per le reclute), il post-it e il
ticker; l'ora e il cielo di Velvet City, il **livello di allerta**, la **Velvet List**, gli agenti in linea;
le ultime trasmissioni e il briefing; la **mappa operativa**: otto distretti che si accendono, zoom con la
rotella o con +, trascinamento, e il fascicolo di ogni distretto (controllo, rischio, luoghi, missioni
aperte lette dalla sezione, Entra e Apri una missione). I distretti sono nel blocco `DIST` di `spy.js`.
Sotto: il conteggio degli agenti per archetipo e gli ultimi arrivi.

Nel riquadro homepage: `data-spy-alert="3"` (allerta da 1 a 5) e `data-spy-list="47/12"` (nomi sulla
Velvet List / gia' decriptati).

## Il sistema: Protocollo Angel

Regolamento casalingo basato su **Blades in the Dark** (Forged in the Dark).

- **Tre attributi, dodici azioni** da 0 a 4: *Stile* (Incantare, Recitare, Intuire, Imporsi), *Ingegno*
  (Hackerare, Indagare, Congegnare, Osservare), *Azione* (Combattere, Acrobazie, Guidare, Infiltrarsi).
- **Pressione** da 0 a 9, **Esposizione** della copertura da 0 a 4, fino a quattro **Cicatrici**.
- **Archetipi**: Face, Glitch, Ghost, Striker, Driver, Gadget, Mastermind (`VILL` in `spy.js`).
- **Talenti**: sei per archetipo (`SPY_TALENTI` in `spy.js`). Nel dossier basta il nome: la skin aggiunge
  effetto, frequenza e colore. **Specialita'**: fino a tre, dalla vita di copertura.

## Le schede

Una scheda e' il primo messaggio di una discussione in Dossier approvati (o in revisione), con righe
`Campo: valore`. Campi letti: Nome, Nome in codice, Ritratto, Volto, Archetipo, Ruolo, Grado, Copertura,
Eta', Residenza, Squadra, Handler, Sfogo, le dodici azioni, Pressione, Esposizione, Cicatrici, Talenti,
Specialita', Gadget, Citazione, Interpretato da, Moodboard. Parti del racconto (in grassetto): Aspetto,
Carattere, Storia, Copertura, Legami, Moodboard.

Ogni account puo' avere fino a **6 agenti** (`pgLimit` in `WG_CONFIG`).

## Il Manuale

Le discussioni della sezione Il Manuale si scrivono in BBCode semplice e la skin le impagina (copertina,
capitoli, indice che segue la lettura, capitolo precedente e successivo):

- una riga tutta in **grassetto** = un capitolo dell'indice; una riga breve tutta in *corsivo* = un sottotitolo;
- il corsivo prima del primo capitolo = l'introduzione;
- righe che iniziano con `- ` = elenco; con `- Nome: testo` diventano schede;
- `Nota:`, `Attenzione:`, `Importante:`, `Esempio:`, `Consiglio:`, `In breve:` a inizio riga = riquadri;
- `[tabella: dadi]`, `[tabella: azioni]`, `[tabella: archetipi]`, `[tabella: talenti]` = tabelle automatiche;
- un blocco `[code]` diventa un modello con il tasto Copia.

L'ordine dei capitoli e' nel blocco `MANUAL` di `spy.js`.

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
