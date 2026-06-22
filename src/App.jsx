import React from 'react';
import { useSimulation } from './useSimulation';
import TopBar from './components/TopBar';
import FactoryMap from './components/FactoryMap';
import SimulationCenter from './components/SimulationCenter';
import Dashboard from './components/Dashboard';
import EventLog from './components/EventLog';
import './index.css';

function App() {
  const sim = useSimulation();

  return (
    <div className="dashboard-layout">
      <TopBar sim={sim} />
      <FactoryMap sim={sim} />
      <SimulationCenter sim={sim} />
      <Dashboard sim={sim} />
      <EventLog sim={sim} />
    </div>
  );
}

export default App;
