import { useMemo } from 'react';
import { nyersAdatok } from './types';
import * as logic from './utils/kekturalogic';
import './App.css';

function App() {
  const szakaszok = useMemo(() => logic.beolvasAdatok(nyersAdatok), []);
  
  const osszHossz = logic.getOsszHossz(szakaszok);
  const legrovidebb = logic.getLegrovidebbSzakasz(szakaszok);
  const vanHianyos = szakaszok.some(logic.HianyosNev);
  const legmagasabb = logic.getLegmagasabbPont(szakaszok, 192);

  return (
    <div className="container">
      <h1>Kéktúra Statisztika </h1>
      
      <div className="card-grid">
        <section className="card">
          <h3>2. Szakaszok száma</h3>
          <p className="big-number">{szakaszok.length} db</p>
        </section>

        <section className="card">
          <h3>3. Teljes útvonal hossza</h3>
          <p className="big-number">{osszHossz.toFixed(3)} km</p>
        </section>

        <section className="card highlight">
          <h3>4. Legrövidebb szakasz</h3>
          <p><strong>Honnan:</strong> {legrovidebb.kezdoPont}</p>
          <p><strong>Hova:</strong> {legrovidebb.vegPont}</p>
          <p><strong>Táv:</strong> {legrovidebb.tavolsag} km</p>
        </section>

        <section className="card">
          <h3>6. Hiányos pecsételőhely név?</h3>
          <p className={`status ${vanHianyos ? 'warning' : 'ok'}`}>
            {vanHianyos ? "⚠️ Igen, van hiányos!" : "✅ Minden rendben."}
          </p>
        </section>

        <section className="card peak">
          <h3>7. Legmagasabb pont adatai</h3>
          <p><strong>Csúcs magassága:</strong> {legmagasabb.magassag} m</p>
          <p><strong>Melyik szakasz végén:</strong> {legmagasabb.szakasz.vegPont}</p>
        </section>
      </div>

      <h2>Szakaszok listája</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Kezdőpont</th>
              <th>Végpont</th>
              <th>Táv (km)</th>
              <th>Pecsét?</th>
            </tr>
          </thead>
          <tbody>
            {szakaszok.map((s, i) => (
              <tr key={i} className={logic.HianyosNev(s) ? 'row-error' : ''}>
                <td>{s.kezdoPont}</td>
                <td>{s.vegPont}</td>
                <td>{s.tavolsag}</td>
                <td>{s.pecsetelohelyE ? '✔️' : '❌'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;