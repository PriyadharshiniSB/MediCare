import React from 'react';
import styles from './TodayTab.module.css';

function formatTime(t) {
  if (!t) return '';
  const [h, m] = t.split(':');
  const hr = parseInt(h);
  return `${hr > 12 ? hr - 12 : hr || 12}:${m} ${hr >= 12 ? 'PM' : 'AM'}`;
}

export default function TodayTab({ medicines, takenIds, toggleTaken }) {
  const taken = takenIds.length;
  const total = medicines.length;
  const percent = total > 0 ? Math.round((taken / total) * 100) : 0;

  return (
    <div className={styles.container}>
      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <span className={styles.statNum}>{total}</span>
          <span className={styles.statLabel}>Total Today</span>
        </div>
        <div className={`${styles.statCard} ${styles.statGreen}`}>
          <span className={styles.statNum}>{taken}</span>
          <span className={styles.statLabel}>Taken ✓</span>
        </div>
        <div className={`${styles.statCard} ${styles.statAmber}`}>
          <span className={styles.statNum}>{total - taken}</span>
          <span className={styles.statLabel}>Remaining</span>
        </div>
      </div>

      {total > 0 && (
        <div className={styles.progressCard}>
          <div className={styles.progressHeader}>
            <span className={styles.progressLabel}>Today's Progress</span>
            <span className={styles.progressPct}>{percent}%</span>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${percent}%` }} />
          </div>
        </div>
      )}

      <div className={styles.listTitle}>
        {total === 0 ? '🌿 No medicines scheduled' : '💊 Medicine Schedule'}
      </div>

      {total === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>🏥</div>
          <p>Go to the <strong>Medicines</strong> tab to add your first medicine!</p>
        </div>
      ) : (
        <div className={styles.list}>
          {[...medicines]
            .sort((a, b) => a.time.localeCompare(b.time))
            .map(med => {
              const isTaken = takenIds.includes(med.id);
              return (
                <div key={med.id} className={`${styles.item} ${isTaken ? styles.taken : ''}`}>
                  <div className={styles.timeBadge}>{formatTime(med.time)}</div>
                  <div className={styles.info}>
                    <div className={styles.name}>{med.name}</div>
                    <div className={styles.detail}>{med.dose} &middot; {med.food}</div>
                    <div className={styles.freq}>{med.freq}</div>
                  </div>
                  <button
                    className={`${styles.checkBtn} ${isTaken ? styles.checked : ''}`}
                    onClick={() => toggleTaken(med.id)}
                    title={isTaken ? 'Mark as not taken' : 'Mark as taken'}
                  >
                    {isTaken ? '✓' : ''}
                  </button>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}
