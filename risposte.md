# Risposte - Tre domande sul flusso dei dati

## 1. Il pulsante «Riavvia»

Non si fa perché le props sono di sola lettura: `SchedaServer` riceve `server` dal padre e lo deve solo disegnare. In più `server.online = true` è una mutazione (settimana 3): l'oggetto resta lo stesso, React non vede differenze e lo schermo non cambierebbe. Anche il riepilogo continuerebbe a dire un'altra cosa.
Il dato `online` vive in `dati.js` e lo importa `App`, quindi è `App` che dovrebbe cambiarlo e poi ripassarlo giù aggiornato, con la formula immutabile `servers.map(s => s.nome === nome ? { ...s, online: true } : s)`.
A fine settimana 7 manca lo stato, cioè `useState` (settimana 8), e manca un modo per far avvisare il padre dal figlio, passando una funzione come prop (tipo `onRiavvia`, come `onElimina` della settimana 7).

## 2. Lo stato calcolato due volte

La regola che decide lo stato è scritta in un posto solo, `statoServer` in `calcoli.js`. Sia `SchedaServer` sia `contaPerStato` usano quella funzione, con gli stessi dati che arrivano da `App`: stessi dati più stessa funzione danno lo stesso risultato. È la *single source of truth* della settimana 5. Lo stato del server non è salvato nei dati, viene calcolato ogni volta, quindi non può disallinearsi. Se cambiamo una soglia in `SOGLIE`, cambiano insieme le schede e il riepilogo.

## 3. Chi riceve cosa

Scelgo `BadgeStato`. Riceve solo la stringa `stato` perché per scegliere colore e testo gli basta quella. È il principio del *least privilege* (settimane 3 e 4): ogni parte vede solo quello che le serve.
Il vantaggio è che il badge si può riusare dappertutto, anche dove non c'è un oggetto server intero (basta scrivere `<BadgeStato stato="critico" />`). Inoltre non dipende da come è fatto l'oggetto server: se un giorno cambiano i nomi delle proprietà nei dati, il badge non va toccato.
