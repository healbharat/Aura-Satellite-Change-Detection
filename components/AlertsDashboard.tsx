
import React from 'react';
import { ChangeAlert } from '../types';

const mockAlerts: ChangeAlert[] = [
  { id: '1', location: 'AOI-01: North Valley', date: '2024-07-18', severity: 'High', changeType: 'New Construction' },
  { id: '2', location: 'AOI-04: River Delta', date: '2024-07-15', severity: 'Medium', changeType: 'Deforestation' },
  { id: '3', location: 'AOI-02: Coastal Plains', date: '2024-07-12', severity: 'Low', changeType: 'Agricultural Shift' },
  { id: '4', location: 'AOI-07: West Mountains', date: '2024-07-05', severity: 'Medium', changeType: 'Road Expansion' },
];

const SeverityBadge: React.FC<{ severity: 'Low' | 'Medium' | 'High' }> = ({ severity }) => {
  const colorClasses = {
    Low: 'bg-green-500/20 text-green-300',
    Medium: 'bg-yellow-500/20 text-yellow-300',
    High: 'bg-red-500/20 text-red-300',
  };
  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${colorClasses[severity]}`}>
      {severity}
    </span>
  );
};

const AlertIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-highlight">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
    </svg>
);


export const AlertsDashboard: React.FC = () => {
  return (
    <div className="bg-secondary rounded-lg shadow-lg p-4 animate-slide-in-left" style={{animationDelay: '100ms'}}>
      <h2 className="text-lg font-semibold text-light mb-4 border-b border-tertiary pb-2 flex items-center gap-2">
        <AlertIcon />
        Recent Alerts
      </h2>
      <ul className="space-y-3 max-h-64 overflow-y-auto pr-2">
        {mockAlerts.map(alert => (
          <li key={alert.id} className="bg-primary p-3 rounded-lg hover:bg-tertiary/50 transition-colors cursor-pointer">
            <div className="flex justify-between items-center mb-1">
              <span className="font-semibold text-sm text-light">{alert.changeType}</span>
              <SeverityBadge severity={alert.severity} />
            </div>
            <p className="text-xs text-accent">{alert.location}</p>
            <p className="text-xs text-tertiary mt-1">{alert.date}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};
