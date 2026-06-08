# MovieApp - NITFLEX 

## Documentazione Tecnica

### Autore

Gloria Candela

---

# 1. Introduzione

Nitflex è una web application sviluppata come progetto per un esame con l'obiettivo di simulare una piattaforma di streaming cinematografico ispirata ai servizi moderni di video on demand.

L'applicazione consente la consultazione di film e serie televisive attraverso dati recuperati in tempo reale dalle API di The Movie Database (TMDB). L'interfaccia è stata progettata per offrire una navigazione semplice e intuitiva, con particolare attenzione all'esperienza utente e all'adattabilità ai diversi dispositivi.

Il progetto è stato realizzato utilizzando esclusivamente tecnologie frontend: HTML per la struttura delle pagine, CSS per la componente grafica e JavaScript per la logica applicativa e la comunicazione con i servizi esterni.

---

# 2. Struttura dell'Applicazione

L'applicazione è organizzata in più pagine HTML collegate tra loro mediante una barra di navigazione comune.

Le principali sezioni disponibili sono:

* Home Page
* Pagina Film
* Pagina Serie TV
* Pagina Profilo

La Home Page rappresenta il punto di accesso principale dell'applicazione e mostra all'utente una selezione di film e serie TV in tendenza. La pagina Film mostra una selezione di film più votati. La pagina Serie TV mostra una selezione di Serie Tv On Air.

L'interfaccia utilizza una struttura responsive basata su Flexbox e CSS Grid per garantire una corretta visualizzazione su desktop, tablet e smartphone (Mobile First).

---

# 3. Esecuzione del Progetto in Locale

Per eseguire correttamente l'applicazione è necessario utilizzare un server locale.

## Metodo utilizzato: Live Server

1. Aprire il progetto tramite Visual Studio Code.
2. Installare l'estensione Live Server.
3. Aprire il file `index.html`.
4. Selezionare l'opzione "Open with Live Server".

## Metodo alternativo: Node.js

Aprire un terminale nella cartella del progetto ed eseguire il comando:

```bash
npx serve .
```

Al termine dell'avvio il server locale renderà disponibile il sito tramite browser.

---

# 4. Configurazione delle API

## Premessa
La protezione delle credenziali è fondamentale per evitare accessi non autorizzati ai servizi esterni utilizzati dall'applicazione. Se una API Key o un token vengono pubblicati all'interno di un repository pubblico, terzi potrebbero utilizzarli impropriamente. Per questo motivo le credenziali devono essere conservate in modo sicuro ed escluse dal controllo di versione tramite strumenti come il file `.gitignore`.

## Autenticazione alle API TMDB
L'autenticazione alle API TMDB è stata realizzata tramite Bearer Token inserito nell'header `Authorization` delle richieste HTTP. 

Sebbene TMDB consenta anche l'autenticazione tramite parametro `api_key` nella query string, nel presente progetto è stato utilizzato il metodo basato su Bearer Token, raccomandato dalla documentazione ufficiale TMDB.

Esempio:

```javascript
const options = {
    method: "GET",
    headers: {
        accept: "application/json",
        Authorization: "Bearer YOUR_TOKEN"
    }
};
```

---

# 5. Comunicazione con TMDB

L'applicazione recupera i dati attraverso richieste asincrone effettuate mediante la funzione `fetch()`.

I risultati restituiti dall'API vengono convertiti in formato JSON e successivamente utilizzati per generare dinamicamente il contenuto delle pagine.

## Home Page

Per la visualizzazione dei film in tendenza viene utilizzato il seguente endpoint:

```http
GET /trending/movie/day
```

L'endpoint restituisce la lista dei film più popolari del giorno.

Per la visualizzazione delle serie televisive in tendenza viene utilizzato il seguente endpoint:

```http
GET /trending/tv/day
```

L'endpoint restituisce la lista delle serie TV più popolari del giorno.

---

## Film

Per la visualizzazione dei film più votati viene utilizzato il seguente endpoint:

```http
GET /trending/movie/top_rated
```

L'endpoint restituisce la lista dei film più votati.

## Serie TV

Per la visualizzazione delle serie in onda viene utilizzato il seguente endpoint:

```http
GET /trending/tv/on_the_air
```

L'endpoint restituisce la lista delle serie on air.

# 6. Gestione Dinamica dei Contenuti

Una volta ricevuti i dati da TMDB, JavaScript genera dinamicamente le card da visualizzare all'interno della pagina.

Per ogni film vengono mostrate:

* locandina;
* titolo;
* data di uscita;
* valutazione media.

Per ogni serie TV vengono mostrate:

* locandina;
* titolo;
* data della prima trasmissione;
* valutazione media.

Ogni card include inoltre un pulsante che consente di visualizzare o nascondere la descrizione completa del contenuto selezionato.

Questa soluzione permette di mantenere il codice HTML indipendente dai dati e di aggiornare automaticamente il catalogo ad ogni caricamento della pagina.

---

# 7. Interfaccia Grafica

Dal punto di vista estetico il progetto adotta una palette cromatica ispirata alle moderne piattaforme di streaming.

Le principali caratteristiche dell'interfaccia sono:

* sfondo scuro;
* utilizzo del rosso come colore principale;
* card con effetti hover;
* immagini di copertina ottimizzate;
* tipografia moderna e leggibile;
* layout responsive.

L'organizzazione dei contenuti è realizzata tramite contenitori flessibili che consentono il riadattamento automatico degli elementi in funzione della dimensione dello schermo.

---
