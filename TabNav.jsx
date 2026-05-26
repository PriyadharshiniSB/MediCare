import React from 'react';
import styles from './TabNav.module.css';

const TABS = [
  { id: 'today', icon: '📅', label: 'Today' },
  { id: 'medicines', icon: '💊', label: 'Medicines' },
  { id: 'history', icon: '📊', label: 'History' },
  { id: 'chat', icon: '🤖', label: 'Ask AI' },
];

export default function TabNav({ active, onChange }) {
  return (
    <nav className={styles.nav}>
      {TABS.map(tab => (
        <button
          key={tab.id}
          className={`${styles.tab} ${active === tab.id ? styles.active : ''}`}
          onClick={() => onChange(tab.id)}
        >
          <span className={styles.icon}>{tab.icon}</span>
          <span className={styles.label}>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
