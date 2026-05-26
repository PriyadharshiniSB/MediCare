import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import TabNav from './components/TabNav';
import TodayTab from './components/TodayTab';
import MedicinesTab from './components/MedicinesTab';
import HistoryTab from './components/HistoryTab';
import ChatTab from './components/ChatTab';
import { useMedicines, useTakenToday } from './hooks/useMedicines';

function App() {
  const [activeTab, setActiveTab] = useState('today');
  const { medicines, addMedicine, deleteMedicine, editMedicine } = useMedicines();
  const { takenIds, toggleTaken } = useTakenToday();

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <Header />
        <TabNav active={activeTab} onChange={setActiveTab} />

        <main className="app-main">
          {activeTab === 'today' && (
            <TodayTab medicines={medicines} takenIds={takenIds} toggleTaken={toggleTaken} />
          )}
          {activeTab === 'medicines' && (
            <MedicinesTab medicines={medicines} addMedicine={addMedicine} deleteMedicine={deleteMedicine} editMedicine={editMedicine} />
          )}
          {activeTab === 'history' && (
            <HistoryTab medicines={medicines} />
          )}
          {activeTab === 'chat' && (
            <ChatTab />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
