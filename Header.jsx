import React from 'react';
import styles from './Header.module.css';

export default function Header() {
  const now = new Date();
  const greeting = now.getHours() < 12 ? 'Good Morning' : now.getHours() < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <header className={styles.header}>
      <div className={styles.pill}>💊 MediCare</div>
      <h1 className={styles.title}>{greeting}!</h1>
      <p className={styles.subtitle}>
        {now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
      </p>
    </header>
  );
}
