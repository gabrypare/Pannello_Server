// src/SchedaServer.jsx
import BadgeStato from "./BadgeStato"
import { statoServer } from "./calcoli"

function SchedaServer({ server }) {
  const stato = statoServer(server)
  const { nome, ruolo, sede, ip, cpu, latenza, servizi, manutenzione } = server

  return (
    <div className={`scheda scheda-${stato}`}>
      <h3>{nome} <BadgeStato stato={stato} /></h3>
      <p className="ruolo">{ruolo} · {sede} · {ip}</p>

      {/* confronto con null e non "cpu ? ..." perché backup-01 ha cpu 0 */}
      <p>CPU: {cpu === null ? "—" : `${cpu}%`}</p>
      <p>Latenza: {latenza === null ? "—" : `${latenza} ms`}</p>

      {/* array vuoto è truthy, quindi controllo la length */}
      <p>Servizi: {servizi.length === 0 ? "nessuno" : servizi.join(", ")}</p>

      {/* manutenzione può mancare (undefined), prima controllo che ci sia */}
      <p>
        Manutenzione: {manutenzione
          ? `${manutenzione.data}, ${manutenzione.motivo}`
          : "nessuna in programma"}
      </p>
    </div>
  )
}

export default SchedaServer