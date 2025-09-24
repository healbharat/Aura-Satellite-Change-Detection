
import React from 'react';
import { AnalysisData } from '../types';

interface AnalysisResultProps {
  data: AnalysisData;
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <div className="bg-primary p-4 rounded-lg flex items-center gap-4">
    <div className="text-highlight bg-secondary p-3 rounded-full">{icon}</div>
    <div>
      <p className="text-sm text-accent">{title}</p>
      <p className="text-xl font-bold text-light">{value}</p>
    </div>
  </div>
);

const AreaIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5A.75.75 0 0114.25 12h.75a.75.75 0 01.75.75v7.5m0 0H21A.75.75 0 0021.75 21v.003c0 .414-.336.75-.75.75H2.25a.75.75 0 00-.75-.75v-.003c0-.414.336.75.75-.75h1.5M13.5 21h-3" /></svg>);
const TypeIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.438.995a6.427 6.427 0 010 1.849c0 .382.145.755.438.995l1.003.827c.48.398.668 1.05.26 1.431l-1.296 2.247a1.125 1.125 0 01-1.37.49l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.063-.374-.313-.686-.645-.87a6.52 6.52 0 01-.22-.127c-.324-.196-.72-.257-1.075-.124l-1.217.456a1.125 1.125 0 01-1.37-.49l-1.296-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.437-.995a6.427 6.427 0 010-1.849c0-.382-.145-.755-.437-.995l-1.004-.827a1.125 1.125 0 01-.26-1.431l1.296-2.247a1.125 1.125 0 011.37-.49l1.217.456c.355.133.75.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>);
const ConfidenceIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);

const renderAiSummary = (summary: string) => {
    const lines = summary.split('\n').filter(line => line.trim() !== '');
    const elements: JSX.Element[] = [];
    let listItems: JSX.Element[] = [];

    const parseLine = (line: string) => {
        const parts = line.split('**');
        return parts.map((part, i) => (i % 2 === 1 ? <strong key={i} className="text-highlight font-semibold">{part}</strong> : part));
    };

    for (const line of lines) {
        if (line.startsWith('- ')) {
            listItems.push(<li key={line}>{parseLine(line.substring(2))}</li>);
        } else {
            if (listItems.length > 0) {
                elements.push(<ul key={elements.length} className="list-disc pl-5 mt-2 space-y-1">{listItems}</ul>);
                listItems = [];
            }
            elements.push(<p key={line} className="font-bold">{parseLine(line)}</p>);
        }
    }
    if (listItems.length > 0) {
        elements.push(<ul key={elements.length} className="list-disc pl-5 mt-2 space-y-1">{listItems}</ul>);
    }

    return elements;
};


export const AnalysisResult: React.FC<AnalysisResultProps> = ({ data }) => {
  const downloadGeoJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data.geoJson));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "analysis_aoi.geojson");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="bg-secondary rounded-lg shadow-lg p-4 animate-fade-in">
      <h2 className="text-lg font-semibold text-light mb-4 border-b border-tertiary pb-2">Analysis Results</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard title="Area Changed" value={`${data.areaChanged.toFixed(2)}%`} icon={<AreaIcon />} />
        <StatCard title="Change Type" value={data.changeType} icon={<TypeIcon />} />
        <StatCard title="Confidence" value={`${(data.confidence * 100).toFixed(1)}%`} icon={<ConfidenceIcon />} />
      </div>

      <div>
        <h3 className="text-md font-semibold text-light mb-2">AI Generated Summary</h3>
        <div className="bg-primary p-4 rounded-lg text-light space-y-2">
            {renderAiSummary(data.aiSummary)}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button onClick={downloadGeoJSON} className="bg-highlight/20 text-highlight font-semibold py-2 px-4 rounded-lg hover:bg-highlight/40 transition-colors">Export as GeoJSON</button>
        <button className="bg-tertiary text-light font-semibold py-2 px-4 rounded-lg hover:bg-accent transition-colors">Export as Shapefile</button>
        <button className="bg-tertiary text-light font-semibold py-2 px-4 rounded-lg hover:bg-accent transition-colors">Export as GeoTIFF</button>
      </div>
    </div>
  );
};
