import { useState, useEffect, useRef, useCallback } from 'react';

const INITIAL_STATS = { produced: 0, defects: 0, inventory: 0, energy: 0 };

const INITIAL_EQUIPMENT = [
  { id: 'feeder', name: 'Raw Material Feeder', type: 'feeder', status: 'running', temp: 30, speed: 100, on: true },
  { id: 'robot1', name: 'Assembly Robot A', type: 'robot', status: 'running', temp: 45, speed: 80, on: true },
  { id: 'scanner', name: 'Quality Scanner', type: 'scanner', status: 'running', temp: 35, speed: 100, on: true },
  { id: 'robot2', name: 'Sorting Robot B', type: 'robot', status: 'running', temp: 40, speed: 90, on: true },
];

export function useSimulation() {
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tick, setTick] = useState(0);
  
  const [stats, setStats] = useState(INITIAL_STATS);
  const [equipments, setEquipments] = useState(INITIAL_EQUIPMENT);
  const [items, setItems] = useState([]);
  const [logs, setLogs] = useState([{ time: '00:00:00', type: 'info', msg: 'Simulation initialized' }]);
  const [history, setHistory] = useState([]);
  const [activeAlerts, setActiveAlerts] = useState([]);

  const addLog = useCallback((msg, type = 'info') => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [{ time, type, msg }, ...prev].slice(0, 50));
  }, []);

  const reset = () => {
    setIsRunning(false);
    setTick(0);
    setStats(INITIAL_STATS);
    setEquipments(INITIAL_EQUIPMENT);
    setItems([]);
    setLogs([{ time: new Date().toLocaleTimeString(), type: 'info', msg: 'Simulation reset' }]);
    setHistory([]);
    setActiveAlerts([]);
  };

  const toggleEquipment = (id) => {
    setEquipments(prev => prev.map(eq => {
      if (eq.id === id) {
        const isTurningOn = !eq.on;
        addLog(`${eq.name} turned ${isTurningOn ? 'ON' : 'OFF'}`, 'info');
        return { ...eq, on: isTurningOn, status: isTurningOn ? 'running' : 'off' };
      }
      return eq;
    }));
  };

  const triggerEvent = (msg, type, equipId = null) => {
    addLog(msg, type);
    if (equipId) {
      setEquipments(prev => prev.map(eq => eq.id === equipId ? { ...eq, status: 'error' } : eq));
    }
  };

  const optimize = () => {
    addLog('Smart Optimization Applied: Speeds synchronized', 'success');
    setEquipments(prev => prev.map(eq => ({ ...eq, speed: 100, status: eq.on ? 'running' : 'off' })));
    setActiveAlerts([]);
  };

  // Main Simulation Loop
  useEffect(() => {
    if (!isRunning) return;

    const tickInterval = 1000 / speed;
    
    const interval = setInterval(() => {
      setTick(t => t + 1);

      // 1. Random Events (2% chance per tick)
      if (Math.random() < 0.02) {
        const r = Math.random();
        if (r < 0.3 && equipments[1].on && equipments[1].status === 'running') {
          triggerEvent('Robot A Overheating', 'warning', 'robot1');
        } else if (r < 0.6 && equipments[2].on && equipments[2].status === 'running') {
          triggerEvent('Scanner calibration error', 'error', 'scanner');
        }
      }

      setItems(prevItems => {
        let newItems = [...prevItems];
        let statsUpdate = { produced: 0, defects: 0, inventory: 0, energy: 0 };
        
        // Move items
        newItems = newItems.map(item => {
          let speedFactor = 2; // base speed
          return { ...item, progress: item.progress + speedFactor };
        });

        // Add new items (if feeder is on)
        const feeder = equipments.find(e => e.id === 'feeder');
        if (feeder && feeder.status === 'running' && Math.random() < 0.4) {
          newItems.push({ id: Date.now(), progress: 0, state: 'raw' });
        }

        // Process states based on progress
        newItems = newItems.map(item => {
          if (item.progress > 20 && item.progress < 40 && item.state === 'raw') {
            const robot = equipments.find(e => e.id === 'robot1');
            if (robot && robot.status === 'running') return { ...item, state: 'assembled' };
          }
          if (item.progress > 50 && item.progress < 70 && item.state === 'assembled') {
            const scanner = equipments.find(e => e.id === 'scanner');
            if (scanner && scanner.status === 'running') {
              const isDefect = Math.random() < 0.1;
              return { ...item, state: isDefect ? 'defective' : 'scanned' };
            }
          }
          return item;
        });

        // Filter finished / defects
        const remainingItems = [];
        newItems.forEach(item => {
          if (item.progress >= 100) {
            if (item.state === 'scanned') {
              statsUpdate.produced += 1;
              statsUpdate.inventory += 1;
            } else {
              statsUpdate.defects += 1;
            }
          } else {
            remainingItems.push(item);
          }
        });

        // Energy calc
        statsUpdate.energy = equipments.filter(e => e.on).length * 5;

        setStats(s => ({
          produced: s.produced + statsUpdate.produced,
          defects: s.defects + statsUpdate.defects,
          inventory: s.inventory + statsUpdate.inventory,
          energy: s.energy + statsUpdate.energy,
        }));

        return remainingItems;
      });

      // Update History for Chart every 5 ticks
      if (tick % 5 === 0) {
        setHistory(prev => {
          const newHist = [...prev, { time: tick, produced: stats.produced, defects: stats.defects }];
          return newHist.length > 20 ? newHist.slice(newHist.length - 20) : newHist;
        });
      }

      // Equipment recovery (auto fix after a while)
      setEquipments(prev => prev.map(eq => {
        if (eq.status === 'error' && Math.random() < 0.1) {
          addLog(`${eq.name} recovered`, 'info');
          return { ...eq, status: 'running' };
        }
        // Fluctuating values
        if (eq.status === 'running') {
           return { ...eq, temp: eq.temp + (Math.random() * 2 - 1) };
        }
        return eq;
      }));

    }, tickInterval);

    return () => clearInterval(interval);
  }, [isRunning, speed, equipments, tick, stats]);

  return {
    isRunning, setIsRunning,
    speed, setSpeed,
    tick,
    stats,
    equipments,
    items,
    logs,
    history,
    activeAlerts,
    reset,
    toggleEquipment,
    optimize
  };
}
