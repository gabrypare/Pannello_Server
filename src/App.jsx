// src/App.jsx
import "./App.css"
import { sistema, servers, avvisi } from "./dati"
import { contaPerStato, cpuMedia, piuLento, trovaServer } from "./calcoli"
import Intestazione from "./Intestazione"
import Riepilogo from "./Riepilogo"
import GrigliaServer from "./GrigliaServer"
import ServerInEvidenza from "./ServerInEvidenza"
import Avvisi from "./Avvisi"

function App() {
  // richiesta 1: quanti server e quanti avvisi
  console.log(servers.length, avvisi.length)

  // i calcoli li fa App, ai componenti arrivano i numeri già pronti
  const online = servers.filter(s => s.online).length
  const cercato = "db-01"
  const serverCercato = trovaServer(servers, cercato)

  return (
    <div className="pannello">
      <Intestazione
        nome={sistema.nome}
        aggiornato={sistema.aggiornato}
        online={online}
        totale={servers.length}
      />

      <Riepilogo
        ok={contaPerStato(servers, "ok")}
        attenzione={contaPerStato(servers, "attenzione")}
        critici={contaPerStato(servers, "critico")}
        offline={contaPerStato(servers, "offline")}
        mediaCpu={cpuMedia(servers)}
        lento={piuLento(servers)}
      />

      <GrigliaServer servers={servers} />

      <ServerInEvidenza cercato={cercato} server={serverCercato} />

      <Avvisi elenco={avvisi} />
    </div>
  )
}

export default App

/*
  SFIDA BLACKOUT - risposte

  1) Con sette server la griglia ne mostra comunque sei, perché in
     GrigliaServer le schede sono scritte a mano da servers[0] a servers[5].
     Però l'intestazione dice "su 7" e il riepilogo conta 7 server: le
     schede e i numeri non sono più d'accordo, è il disallineamento
     della settimana 5.
     Con cinque server invece servers[5] è undefined: SchedaServer lo passa
     a statoServer, che legge server.online e va in errore. Pagina bianca
     e in console "Cannot read properties of undefined (reading 'online')".
     (L'abbiamo provato, succede proprio così.)
     Per questo serve map(), che fa tante schede quanti sono i server.

  2) View = f(State): l'interfaccia è una funzione dei dati. I componenti
     non salvano niente e non decidono niente, disegnano solo quello che
     ricevono. I dati partono da App e scendono con le props (flusso
     unidirezionale), quindi se cambio i dati in cima tutti i componenti
     sotto si ridisegnano da soli, senza toccarli.
*/

/*
  RISPOSTE:

  1) Il pulsante "Riavvia"
     Non si fa perché le props sono di sola lettura: SchedaServer
     riceve il server dal padre e lo deve solo mostrare, non
     modificare. Il dato online sta in App, quindi solo App può
     cambiarlo e poi passarlo di nuovo ai componenti sotto.
     Se lo cambiasse la scheda, il resto della pagina non lo
     saprebbe e i numeri del riepilogo sarebbero sbagliati.
     Per farlo mancano due cose che vedremo nella settimana 8:
     useState per i dati che cambiano, e una funzione passata
     come prop per avvisare App del clic.

  2) Lo stato calcolato due volte
     La regola per decidere lo stato è scritta una volta sola,
     nella funzione statoServer. La usano sia la scheda per il
     colore sia contaPerStato per il riepilogo, e tutte e due
     partono dagli stessi dati. Stessi dati e stessa funzione
     danno sempre lo stesso risultato, quindi schede e numeri
     non possono essere diversi.

  3) Chi riceve cosa
     Scelgo BadgeStato. Riceve solo lo stato perché per scegliere
     il colore e il testo gli basta quello. Così è più semplice
     e si può riusare dappertutto, per esempio scrivendo
     <BadgeStato stato="critico" />. E se cambiano i dati dei
     server, il badge non va modificato.
     
*/


