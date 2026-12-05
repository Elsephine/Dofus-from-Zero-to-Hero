// Événement Nowel : les quêtes journalières mises en avant sur Aujourd'hui (et dans Quêtes › Répétables) pendant l'événement.
import { Gift } from 'lucide-react';
import { nowelDaily } from './data/jeu/quetes';
import { repKey, resetIn } from './model/repeat';
import { profiles } from './model/profiles';
import { teamInfo, toggle, useProgress } from './model/progress';

/** Nowel en cours (du 1er décembre au 10 janvier, heure de Paris). */
export function nowelActive(d = new Date()) {
  const [m, day] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', month: '2-digit', day: '2-digit' }).format(d).split('-').map(Number);
  return m === 12 || (m === 1 && day <= 10);
}

export function NowelCard({ profileId, isDone }: { profileId: number; isDone: (p: number, id: string) => boolean }) {
  useProgress();
  if (!nowelActive() || !nowelDaily.length) return null;
  const { team } = teamInfo();
  const mates = profiles.filter(p => p.id !== profileId && team[p.id]);
  const done = nowelDaily.filter(q => isDone(profileId, repKey(q))).length;
  return (
    <section className="panel nowel-card">
      <header>
        <h3><Gift size={18} /> Nowel · quêtes du jour</h3>
        <span className="nowel-count">{done}/{nowelDaily.length}</span>
        <small className="meta">Remise à zéro dans {resetIn('j')}</small>
      </header>
      <ul>
        {nowelDaily.map(q => {
          const ok = isDone(profileId, repKey(q));
          return (
            <li key={q.id} className={ok ? 'done' : ''}>
              <label>
                <input type="checkbox" checked={ok} onChange={() => toggle(profileId, repKey(q))} />
                <span className="nm">{q.n}{q.n === 'Joyeux Nowel' && <small className="meta"> · une version selon ton niveau</small>}</span>
                <small className="lv">niv. {q.l}+</small>
              </label>
              {mates.length > 0 && <span className="who">{mates.map(m => <img key={m.id} src={`${import.meta.env.BASE_URL}persos/${m.image}`} alt={m.name}
                title={`${m.name} : ${isDone(m.id, repKey(q)) ? 'faite aujourd’hui' : 'pas encore'}`} className={isDone(m.id, repKey(q)) ? 'ok' : 'no'} />)}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
