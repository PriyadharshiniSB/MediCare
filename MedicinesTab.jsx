import React, { useState } from 'react';
import styles from './MedicinesTab.module.css';

const EMPTY_FORM = { name: '', dose: '', freq: 'Once daily', time: '08:00', food: 'After food', notes: '' };
const FREQS = ['Once daily', 'Twice daily', 'Three times daily', 'Every 8 hours', 'As needed', 'Weekly'];
const FOODS = ['After food', 'Before food', 'With food', 'Empty stomach', 'No restriction'];

function formatTime(t) {
  if (!t) return '';
  const [h, m] = t.split(':');
  const hr = parseInt(h);
  return `${hr > 12 ? hr - 12 : hr || 12}:${m} ${hr >= 12 ? 'PM' : 'AM'}`;
}

export default function MedicinesTab({ medicines, addMedicine, deleteMedicine }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(true);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleAdd = () => {
    if (!form.name.trim()) { setError('Please enter the medicine name.'); return; }
    addMedicine(form);
    setForm(EMPTY_FORM);
    setShowForm(false);
  };

  return (
    <div className={styles.container}>
      <button className={styles.toggleFormBtn} onClick={() => setShowForm(v => !v)}>
        {showForm ? '✕ Close Form' : '＋ Add New Medicine'}
      </button>

      {showForm && (
        <div className={styles.formCard}>
          <h2 className={styles.formTitle}>Add Medicine</h2>

          <div className={styles.formGroup}>
            <label className={styles.label}>Medicine Name *</label>
            <input
              className={styles.input}
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Paracetamol 500mg"
            />
            {error && <p className={styles.error}>{error}</p>}
          </div>

          <div className={styles.grid2}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Dosage</label>
              <input className={styles.input} name="dose" value={form.dose} onChange={handleChange} placeholder="e.g. 1 tablet" />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Time</label>
              <input className={styles.input} type="time" name="time" value={form.time} onChange={handleChange} />
            </div>
          </div>

          <div className={styles.grid2}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Frequency</label>
              <select className={styles.input} name="freq" value={form.freq} onChange={handleChange}>
                {FREQS.map(f => <option key={f}>{f}</option>)}
              </select>
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>With Food?</label>
              <select className={styles.input} name="food" value={form.food} onChange={handleChange}>
                {FOODS.map(f => <option key={f}>{f}</option>)}
              </select>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Notes (optional)</label>
            <textarea
              className={`${styles.input} ${styles.textarea}`}
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Any special instructions..."
              rows={2}
            />
          </div>

          <button className={styles.addBtn} onClick={handleAdd}>
            ＋ Add Medicine
          </button>
        </div>
      )}

      <div className={styles.listHeader}>
        <span className={styles.listTitle}>My Medicines</span>
        <span className={styles.listCount}>{medicines.length} total</span>
      </div>

      {medicines.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>💊</div>
          <p>No medicines added yet. Add your first medicine above!</p>
        </div>
      ) : (
        <div className={styles.list}>
          {medicines.map(med => (
            <div key={med.id} className={styles.medCard}>
              <div className={styles.medTop}>
                <div className={styles.medIcon}>💊</div>
                <div className={styles.medInfo}>
                  <div className={styles.medName}>{med.name}</div>
                  <div className={styles.medDose}>{med.dose || 'As prescribed'}</div>
                </div>
                <button className={styles.deleteBtn} onClick={() => deleteMedicine(med.id)} title="Delete">🗑</button>
              </div>
              <div className={styles.medTags}>
                <span className={styles.tag}>{formatTime(med.time)}</span>
                <span className={styles.tag}>{med.freq}</span>
                <span className={`${styles.tag} ${styles.tagFood}`}>{med.food}</span>
              </div>
              {med.notes && <div className={styles.medNotes}>📝 {med.notes}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
