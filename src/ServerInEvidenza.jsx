// src/ServerInEvidenza.jsx
import SchedaServer from "./SchedaServer"

function ServerInEvidenza({ cercato, server }) {
  return (
    <section className="evidenza">
      <h2>Server cercato: {cercato}</h2>

      {/* il ternario sceglie fra due pezzi di JSX */}
      {server === undefined
        ? <p className="non-trovato">Nessun server si chiama {cercato}</p>
        : <SchedaServer server={server} />}
    </section>
  )
}

export default ServerInEvidenza