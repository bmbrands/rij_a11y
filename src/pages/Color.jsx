import React, { useState } from 'react';
import './Color.css';

const servers = [
  { name: 'Eddy', status: 'running', disk: '120 GB / 500 GB', network: '45 Mbit/s' },
  { name: 'Kim', status: 'warning', disk: '489 GB / 500 GB', network: '12 Mbit/s' },
  { name: 'Mail', status: 'error', disk: '— ', network: '0 Mbit/s' },
  { name: 'Mordor', status: 'running', disk: '78 GB / 2 TB', network: '210 Mbit/s' },
];

const statusLabels = { running: 'Draait', warning: 'Probleem', error: 'Error' };

export default function Color() {
  const [hasColor, setHasColor] = useState(true);
  const [rebooted, setRebooted] = useState(false);

  return (
    <div className={`color-page${hasColor ? '' : ' no-color'}${rebooted ? ' rebooted' : ''}`}>
      <h1>Server Status</h1>

      <div className="color-btn-row">
        <button className="color-toggle-btn" onClick={() => setHasColor(c => !c)}>
          {hasColor ? 'stop' : 'start'}
        </button>
        <button className="color-toggle-btn" onClick={() => setRebooted(r => !r)}>
          reboot
        </button>
      </div>

      <div className="color-alert">
        ⚠ Server <strong>Mail</strong> is offline sinds 14:32. Neem contact op met systeembeheer.
      </div>

      <table className="server-table">
        <thead>
          <tr>
            <th>Server</th>
            <th>Status</th>
            <th>Diskspace</th>
            <th>Network Traffic</th>
          </tr>
        </thead>
        <tbody>
          {servers.map(s => (
            <tr key={s.name}>
              <td>{s.name}</td>
              <td><span className={`status-${s.status}`}>{rebooted ? statusLabels[s.status] : '\u00A0'}</span></td>
              <td>{s.disk}</td>
              <td>{s.network}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
