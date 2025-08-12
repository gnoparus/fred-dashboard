'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import Sidebar from './components/Sidebar';
import { fredAPI, ChartDataPoint } from './services/fredAPI';

// Chart data state interface
interface ChartState {
  data: ChartDataPoint[];
  loading: boolean;
  error: string | null;
}

function ChartCard({ 
  title, 
  children, 
  loading = false, 
  error = null, 
  className = "",
  onRetry
}: { 
  title: string; 
  children: React.ReactNode; 
  loading?: boolean;
  error?: string | null;
  className?: string;
  onRetry?: () => void;
}) {
  return (
    <div className={`bg-gray-200 rounded-lg p-2 flex flex-col h-full ${className}`}>
      <h2 className="text-base lg:text-lg font-bold mb-2 text-black">{title}</h2>
      <div className="flex-1 w-full">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-gray-600">Loading data...</span>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="text-red-600 mb-2">⚠️ Error loading data</div>
            <div className="text-sm text-gray-600 mb-4">{error}</div>
            {onRetry && (
              <button 
                onClick={onRetry}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Retry
              </button>
            )}
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Chart data states
  const [cpiData, setCpiData] = useState<ChartState>({ data: [], loading: true, error: null });
  const [laborData, setLaborData] = useState<ChartState>({ data: [], loading: true, error: null });
  const [treasury10YearData, setTreasury10YearData] = useState<ChartState>({ data: [], loading: true, error: null });
  const [treasury3MonthData, setTreasury3MonthData] = useState<ChartState>({ data: [], loading: true, error: null });

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      // Fetch CPI data
      try {
        setCpiData(prev => ({ ...prev, loading: true, error: null }));
        const cpi = await fredAPI.getCPIData(60);
        setCpiData({ data: cpi, loading: false, error: null });
      } catch (error) {
        setCpiData({ data: [], loading: false, error: error instanceof Error ? error.message : 'Failed to load CPI data' });
      }

      // Fetch unemployment data
      try {
        setLaborData(prev => ({ ...prev, loading: true, error: null }));
        const unemployment = await fredAPI.getUnemploymentData(60);
        setLaborData({ data: unemployment, loading: false, error: null });
      } catch (error) {
        setLaborData({ data: [], loading: false, error: error instanceof Error ? error.message : 'Failed to load unemployment data' });
      }

      // Fetch 10-year treasury data
      try {
        setTreasury10YearData(prev => ({ ...prev, loading: true, error: null }));
        const treasury10 = await fredAPI.get10YearTreasuryData(60);
        setTreasury10YearData({ data: treasury10, loading: false, error: null });
      } catch (error) {
        setTreasury10YearData({ data: [], loading: false, error: error instanceof Error ? error.message : 'Failed to load 10-year treasury data' });
      }

      // Fetch 3-month treasury data
      try {
        setTreasury3MonthData(prev => ({ ...prev, loading: true, error: null }));
        const treasury3 = await fredAPI.get3MonthTreasuryData(60);
        setTreasury3MonthData({ data: treasury3, loading: false, error: null });
      } catch (error) {
        setTreasury3MonthData({ data: [], loading: false, error: error instanceof Error ? error.message : 'Failed to load 3-month treasury data' });
      }
    };

    fetchData();
  }, []);

  // Retry functions
  const retryCPI = async () => {
    try {
      setCpiData(prev => ({ ...prev, loading: true, error: null }));
      const cpi = await fredAPI.getCPIData(60);
      setCpiData({ data: cpi, loading: false, error: null });
    } catch (error) {
      setCpiData({ data: [], loading: false, error: error instanceof Error ? error.message : 'Failed to load CPI data' });
    }
  };

  const retryLabor = async () => {
    try {
      setLaborData(prev => ({ ...prev, loading: true, error: null }));
      const unemployment = await fredAPI.getUnemploymentData(60);
      setLaborData({ data: unemployment, loading: false, error: null });
    } catch (error) {
      setLaborData({ data: [], loading: false, error: error instanceof Error ? error.message : 'Failed to load unemployment data' });
    }
  };

  const retry10Year = async () => {
    try {
      setTreasury10YearData(prev => ({ ...prev, loading: true, error: null }));
      const treasury10 = await fredAPI.get10YearTreasuryData(60);
      setTreasury10YearData({ data: treasury10, loading: false, error: null });
    } catch (error) {
      setTreasury10YearData({ data: [], loading: false, error: error instanceof Error ? error.message : 'Failed to load 10-year treasury data' });
    }
  };

  const retry3Month = async () => {
    try {
      setTreasury3MonthData(prev => ({ ...prev, loading: true, error: null }));
      const treasury3 = await fredAPI.get3MonthTreasuryData(60);
      setTreasury3MonthData({ data: treasury3, loading: false, error: null });
    } catch (error) {
      setTreasury3MonthData({ data: [], loading: false, error: error instanceof Error ? error.message : 'Failed to load 3-month treasury data' });
    }
  };

  return (
    <div className="h-screen bg-gray-100 flex overflow-hidden">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      {/* Main content */}
      <div className="flex-1 flex flex-col h-full">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-4 py-3">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Economic Indicators Dashboard
          </h1>
          <p className="text-sm text-gray-600">
            Real-time economic data from the Federal Reserve Economic Data (FRED) system
          </p>
        </div>

        {/* Charts */}
        <div className="flex-1 p-2 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 h-full">
            <ChartCard 
              title="CPI - last five years" 
              loading={cpiData.loading} 
              error={cpiData.error}
              onRetry={retryCPI}
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={cpiData.data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="label" 
                    interval="preserveStartEnd"
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    label={{ value: 'Growth rate (%)', angle: -90, position: 'insideLeft' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#2563EB" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard 
              title="Unemployment Rate" 
              loading={laborData.loading} 
              error={laborData.error}
              onRetry={retryLabor}
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={laborData.data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="label" 
                    interval="preserveStartEnd"
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    label={{ value: 'Percent', angle: -90, position: 'insideLeft' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#2563EB" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard 
              title="Interest Rates: 10-Year Treasury" 
              loading={treasury10YearData.loading} 
              error={treasury10YearData.error}
              onRetry={retry10Year}
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={treasury10YearData.data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="label" 
                    interval="preserveStartEnd"
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    label={{ value: 'Percent', angle: -90, position: 'insideLeft' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#2563EB" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard 
              title="Interest Rates: 3-Month Treasury" 
              loading={treasury3MonthData.loading} 
              error={treasury3MonthData.error}
              onRetry={retry3Month}
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={treasury3MonthData.data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="label" 
                    interval="preserveStartEnd"
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    label={{ value: 'Percent', angle: -90, position: 'insideLeft' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#2563EB" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>
      </div>
    </div>
  );
}
