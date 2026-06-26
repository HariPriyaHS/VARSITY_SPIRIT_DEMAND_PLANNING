export type PlantName = 'Plant A' | 'Plant B' | 'Plant C';

export interface KpiMetric {
  id: string;
  title: string;
  value: number;
  tone: 'demand' | 'inventory' | 'purchaseOrder' | 'transit';
}

export interface ForecastPoint {
  month: string;
  historical: number;
  forecast: number;
}

export interface PlantSummaryPoint {
  name: PlantName;
  value: number;
}

export interface PlantForecastPoint {
  month: string;
  actual: number;
  predicted: number;
}

export interface PlantDemandPoint {
  plant: PlantName;
  demand: number;
}

export interface MonthlyDemandPoint {
  month: string;
  lastYearActual: number;
  predicted: number;
}

const unitFormatter = new Intl.NumberFormat('en-US');

export const formatUnits = (value: number): string =>
  `${unitFormatter.format(value)} units`;

export const KPI_METRICS: readonly KpiMetric[] = [
  {
    id: 'forecast-demand',
    title: 'Forecast Demand',
    value: 12450,
    tone: 'demand',
  },
  {
    id: 'inventory-on-hand',
    title: 'Inventory on Hand',
    value: 8320,
    tone: 'inventory',
  },
  {
    id: 'open-purchase-orders',
    title: 'Open PO',
    value: 3150,
    tone: 'purchaseOrder',
  },
  {
    id: 'in-transit',
    title: 'Transit',
    value: 1220,
    tone: 'transit',
  },
] as const;

export const FORECAST_DATA: readonly ForecastPoint[] = [
  { month: 'Jan', historical: 4000, forecast: 2400 },
  { month: 'Feb', historical: 3000, forecast: 1398 },
  { month: 'Mar', historical: 2000, forecast: 9800 },
  { month: 'Apr', historical: 2780, forecast: 3908 },
  { month: 'May', historical: 1890, forecast: 4800 },
  { month: 'Jun', historical: 2390, forecast: 3800 },
  { month: 'Jul', historical: 3490, forecast: 4300 },
  { month: 'Aug', historical: 2100, forecast: 3800 },
  { month: 'Sep', historical: 2780, forecast: 2300 },
] as const;

export const PLANT_SUMMARY_DATA: readonly PlantSummaryPoint[] = [
  { name: 'Plant A', value: 4000 },
  { name: 'Plant B', value: 3000 },
  { name: 'Plant C', value: 2800 },
] as const;

export const PLANT_DETAIL_DATA: Record<
  PlantName,
  readonly PlantForecastPoint[]
> = {
  'Plant A': [
    { month: 'Jan', actual: 4000, predicted: 2400 },
    { month: 'Feb', actual: 3000, predicted: 1398 },
    { month: 'Mar', actual: 2000, predicted: 9800 },
    { month: 'Apr', actual: 2780, predicted: 3908 },
    { month: 'May', actual: 1890, predicted: 4800 },
    { month: 'Jun', actual: 2390, predicted: 3800 },
    { month: 'Jul', actual: 3490, predicted: 4300 },
    { month: 'Aug', actual: 2100, predicted: 3800 },
    { month: 'Sep', actual: 2780, predicted: 2300 },
  ],
  'Plant B': [
    { month: 'Jan', actual: 3000, predicted: 2000 },
    { month: 'Feb', actual: 2500, predicted: 1800 },
    { month: 'Mar', actual: 2200, predicted: 2500 },
    { month: 'Apr', actual: 2800, predicted: 2200 },
    { month: 'May', actual: 3200, predicted: 3000 },
    { month: 'Jun', actual: 2900, predicted: 2800 },
    { month: 'Jul', actual: 3100, predicted: 3200 },
    { month: 'Aug', actual: 2700, predicted: 2900 },
    { month: 'Sep', actual: 3000, predicted: 2700 },
  ],
  'Plant C': [
    { month: 'Jan', actual: 2800, predicted: 2200 },
    { month: 'Feb', actual: 2400, predicted: 2000 },
    { month: 'Mar', actual: 2100, predicted: 2300 },
    { month: 'Apr', actual: 2600, predicted: 2400 },
    { month: 'May', actual: 2900, predicted: 2700 },
    { month: 'Jun', actual: 2700, predicted: 2600 },
    { month: 'Jul', actual: 2900, predicted: 3000 },
    { month: 'Aug', actual: 2500, predicted: 2700 },
    { month: 'Sep', actual: 2700, predicted: 2500 },
  ],
};

export const PLANT_DEMAND_DATA: readonly PlantDemandPoint[] = [
  { plant: 'Plant A', demand: 4500 },
  { plant: 'Plant B', demand: 3200 },
  { plant: 'Plant C', demand: 2800 },
] as const;

export const MONTHLY_DEMAND_DATA: readonly MonthlyDemandPoint[] = [
  { month: 'Jan', lastYearActual: 3200, predicted: 3100 },
  { month: 'Feb', lastYearActual: 2800, predicted: 2900 },
  { month: 'Mar', lastYearActual: 4100, predicted: 4200 },
  { month: 'Apr', lastYearActual: 3600, predicted: 3500 },
  { month: 'May', lastYearActual: 4300, predicted: 4400 },
  { month: 'Jun', lastYearActual: 3900, predicted: 3800 },
  { month: 'Jul', lastYearActual: 4700, predicted: 4600 },
  { month: 'Aug', lastYearActual: 4200, predicted: 4100 },
  { month: 'Sep', lastYearActual: 3800, predicted: 3900 },
] as const;
