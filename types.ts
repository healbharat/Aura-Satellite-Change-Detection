export type Point = {
  x: number;
  y: number;
};

export type AOI = Point[];

export interface ChangeAlert {
  id: string;
  location: string;
  date: string;
  severity: 'Low' | 'Medium' | 'High';
  changeType: string;
}

export interface AnalysisData {
  areaChanged: number; // in percentage
  changeType: string;
  confidence: number; // 0 to 1
  aiSummary: string;
  // Fix: Changed type from GeoJSON.FeatureCollection to 'any' to resolve missing namespace error.
  geoJson: any;
}
