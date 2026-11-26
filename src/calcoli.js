// src/calcoli.js
// solo funzioni JavaScript: niente JSX e niente React

export const SOGLIE = { attenzione: 70, critico: 90 }

// prima controllo online, se no cache-01 (cpu null) finisce in "ok"
export function statoServer(server) {
  return !server.online ? "offline"
    : server.cpu >= SOGLIE.critico ? "critico"
    : server.cpu >= SOGLIE.attenzione ? "attenzione"
    : "ok"
}

export function contaPerStato(servers, stato) {
  return servers.filter(s => statoServer(s) === stato).length
}

export function cpuMedia(servers) {
  // filtro su online e non su cpu: backup-01 ha cpu 0, che è falsy
  const accesi = servers.filter(s => s.online)

  if (accesi.length === 0) return null

  const somma = accesi.reduce((acc, s) => acc + s.cpu, 0)
  return somma / accesi.length
}

export function piuLento(servers) {
  const accesi = servers.filter(s => s.online)

  // valore iniziale null: se nessuno è acceso il risultato resta null
  return accesi.reduce(
    (lento, s) => lento === null || s.latenza > lento.latenza ? s : lento,
    null
  )
}

export function trovaServer(servers, nome) {
  return servers.find(s => s.nome === nome)
}