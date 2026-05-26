import { useState, useEffect } from 'react';

export function useMedicines() {
  const [medicines, setMedicines] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('medicare_meds') || '[]');
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('medicare_meds', JSON.stringify(medicines));
  }, [medicines]);

  const addMedicine = (med) => {
    setMedicines(prev => [...prev, { ...med, id: Date.now() }]);
  };

  const deleteMedicine = (id) => {
    setMedicines(prev => prev.filter(m => m.id !== id));
  };

  const editMedicine = (id, updates) => {
    setMedicines(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  return { medicines, addMedicine, deleteMedicine, editMedicine };
}

export function useTakenToday() {
  const key = 'medicare_taken_' + new Date().toDateString();
  const [takenIds, setTakenIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key) || '[]');
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(takenIds));
  }, [takenIds, key]);

  const toggleTaken = (id) => {
    setTakenIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return { takenIds, toggleTaken };
}
