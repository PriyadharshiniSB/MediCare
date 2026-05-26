import React from 'react';
import styles from './HistoryTab.module.css';

export default function HistoryTab({ medicines }) {
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = 'medicare_taken_' + d.toDateString();
    let taken = [];
    try { taken = JSON.parse(localStorage.getItem(key) || '[]'); } catch {}
    days.push({
      label: i === 0 ? 'Today' : i === 1 ? 'Yesterday' : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }),
      date: d,
      taken: taken.length,
      total: medicines.length,
      percent: medicines.length > 0 ? Math.round((taken.length / medicines.length) * 100) : 0
    });
  }

  return (
    <div className={styles.container}>
      <div className={styles.sectionTitle}>📊 Last 7 Days</div>

      {medicines.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📋</div>
          <p>Add medicines first to see your history!</p>
        </div>
      ) : (
        <div className={styles.list}>
          {days.map((day, i) => (
            <div key={i} className={styles.dayCard}>
              <div className={styles.dayHeader}>
                <span className={styles.dayLabel}>{day.label}</span>
                <span className={styles.dayFraction}>{day.taken}/{day.total}</span>
              </div>
              <div className={styles.barBg}>
                <div
                  className={`${styles.barFill} ${day.percent === 100 ? styles.full : day.percent >= 50 ? styles.mid : styles.low}`}
                  style={{ width: `${day.percent}%` }}
                />
              </div>
              <div className={styles.dayPct}>
                <span>{day.percent}% adherence</span>
                {day.percent === 100 && <span className={styles.badge}>🌟 Perfect</span>}
                {day.percent === 0 && day.total > 0 && <span className={`${styles.badge} ${styles.badgeMiss}`}>Missed</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className={styles.tip}>
        <div className={styles.tipIcon}>💡</div>
        <div>
          <strong>Tip:</strong> Taking medicines at the same time every day improves effectiveness. Set a daily alarm to help you remember!
        </div>
      </div>
    </div>
  );
}
