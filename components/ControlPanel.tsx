
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ControlPanelProps {
  onAnalyze: () => void;
  onClearAoi: () => void;
  isAnalyzing: boolean;
  isAoiDefined: boolean;
}

const mockTimeSeriesData = [
  { name: 'Jan', changeIndex: 2.1 },
  { name: 'Feb', changeIndex: 2.3 },
  { name: 'Mar', changeIndex: 2.2 },
  { name: 'Apr', changeIndex: 3.5 },
  { name: 'May', changeIndex: 4.1 },
  { name: 'Jun', changeIndex: 4.5 },
  { name: 'Jul', changeIndex: 4.6 },
  { name: 'Aug', changeIndex: 3.9 },
];

const TimeSeriesChart: React.FC = () => (
  <div className="h-48 mt-4">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={mockTimeSeriesData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(119, 141, 169, 0.3)" />
        <XAxis dataKey="name" stroke="#778DA9" fontSize={12} />
        <YAxis stroke="#778DA9" fontSize={12} />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(13, 27, 42, 0.8)',
            borderColor: '#415A77',
            color: '#E0E1DD'
          }}
        />
        <Legend wrapperStyle={{fontSize: "14px"}} />
        <Line type="monotone" dataKey="changeIndex" name="Change Index" stroke="#62CDFF" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export const ControlPanel: React.FC<ControlPanelProps> = ({ onAnalyze, onClearAoi, isAnalyzing, isAoiDefined }) => {
  return (
    <div className="bg-secondary rounded-lg shadow-lg p-4 animate-slide-in-left">
      <h2 className="text-lg font-semibold text-light mb-4 border-b border-tertiary pb-2">Controls & Analysis</h2>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="before-date" className="block text-sm font-medium text-accent mb-1">Before Date</label>
          <input type="date" id="before-date" defaultValue="2023-01-15" className="w-full bg-primary border border-tertiary rounded-md p-2 text-light focus:ring-highlight focus:border-highlight"/>
        </div>
        <div>
          <label htmlFor="after-date" className="block text-sm font-medium text-accent mb-1">After Date</label>
          <input type="date" id="after-date" defaultValue="2024-07-20" className="w-full bg-primary border border-tertiary rounded-md p-2 text-light focus:ring-highlight focus:border-highlight"/>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <button
          onClick={onAnalyze}
          disabled={isAnalyzing || !isAoiDefined}
          className="w-full bg-highlight text-primary font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-all disabled:bg-tertiary disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isAnalyzing ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : "Analyze Changes"}
        </button>
        <button
          onClick={onClearAoi}
          disabled={isAnalyzing}
          className="w-full bg-tertiary text-light font-semibold py-2 px-4 rounded-lg hover:bg-accent transition-colors disabled:opacity-50"
        >
          Clear AOI
        </button>
      </div>

      <div className="mt-6">
        <h3 className="text-md font-semibold text-light mb-2">Time Series Overview</h3>
        <TimeSeriesChart/>
      </div>
    </div>
  );
};
