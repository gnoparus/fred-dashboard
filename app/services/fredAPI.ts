// FRED API Service Module
// Handles all interactions with the Federal Reserve Economic Data API

interface FredObservation {
  realtime_start: string;
  realtime_end: string;
  date: string;
  value: string;
}

interface FredResponse {
  realtime_start: string;
  realtime_end: string;
  observation_start: string;
  observation_end: string;
  units: string;
  output_type: number;
  file_type: string;
  order_by: string;
  sort_order: string;
  count: number;
  offset: number;
  limit: number;
  observations: FredObservation[];
}

interface ChartDataPoint {
  date: string;
  value: number;
  label: string;
}

class FredAPIService {
  private readonly baseURL = '/api/fred';
  private readonly apiKey: string;

  constructor() {
    this.apiKey = process.env.NEXT_PUBLIC_FRED_API_KEY || '';
    if (!this.apiKey || this.apiKey === 'your_fred_api_key_here') {
      console.warn(
        'FRED API key not configured. Please set NEXT_PUBLIC_FRED_API_KEY in your .env.local file.'
      );
    }
  }

  /**
   * Fetch series observations from FRED API
   */
  async fetchSeries(
    seriesId: string,
    options: {
      limit?: number;
      sortOrder?: 'asc' | 'desc';
      observationStart?: string;
      observationEnd?: string;
    } = {}
  ): Promise<FredResponse> {
    const {
      limit = 100,
      sortOrder = 'desc',
      observationStart,
      observationEnd
    } = options;

    const params = new URLSearchParams({
      series_id: seriesId,
      file_type: 'json',
      limit: limit.toString(),
      sort_order: sortOrder,
    });

    if (observationStart) {
      params.append('observation_start', observationStart);
    }
    if (observationEnd) {
      params.append('observation_end', observationEnd);
    }

    const url = `${this.baseURL}/series/observations?${params.toString()}`;

    try {
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`FRED API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      
      if (data.error_code) {
        throw new Error(`FRED API error: ${data.error_message}`);
      }

      return data;
    } catch (error) {
      console.error(`Error fetching FRED series ${seriesId}:`, error);
      throw error;
    }
  }

  /**
   * Transform FRED data to chart-ready format
   */
  transformToChartData(fredData: FredResponse): ChartDataPoint[] {
    return fredData.observations
      .filter(obs => obs.value !== '.' && obs.value !== '') // Filter out missing values
      .map(obs => {
        const date = new Date(obs.date);
        const value = parseFloat(obs.value);
        
        return {
          date: obs.date,
          value: value,
          label: this.formatDateLabel(date)
        };
      })
      .reverse(); // Return in chronological order
  }

  /**
   * Format date for chart labels
   */
  private formatDateLabel(date: Date): string {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'short' 
    };
    return date.toLocaleDateString('en-US', options);
  }

  /**
   * Calculate period-over-period growth rates (for CPI)
   */
  calculateGrowthRates(data: ChartDataPoint[]): ChartDataPoint[] {
    const result: ChartDataPoint[] = [];
    
    for (let i = 1; i < data.length; i++) {
      const current = data[i];
      const previous = data[i - 1];
      
      if (previous.value > 0) {
        const growthRate = ((current.value - previous.value) / previous.value) * 100;
        result.push({
          date: current.date,
          value: growthRate,
          label: current.label
        });
      }
    }
    
    return result;
  }

  /**
   * Get Consumer Price Index data
   */
  async getCPIData(months: number = 60): Promise<ChartDataPoint[]> {
    try {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setMonth(endDate.getMonth() - months);

      const fredData = await this.fetchSeries('CPIAUCSL', {
        limit: months + 12, // Extra buffer for growth rate calculation
        sortOrder: 'asc',
        observationStart: startDate.toISOString().split('T')[0],
        observationEnd: endDate.toISOString().split('T')[0]
      });

      const chartData = this.transformToChartData(fredData);
      return this.calculateGrowthRates(chartData);
    } catch (error) {
      console.error('Error fetching CPI data:', error);
      throw error;
    }
  }

  /**
   * Get Unemployment Rate data
   */
  async getUnemploymentData(months: number = 60): Promise<ChartDataPoint[]> {
    try {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setMonth(endDate.getMonth() - months);

      const fredData = await this.fetchSeries('UNRATE', {
        limit: months,
        sortOrder: 'asc',
        observationStart: startDate.toISOString().split('T')[0],
        observationEnd: endDate.toISOString().split('T')[0]
      });

      return this.transformToChartData(fredData);
    } catch (error) {
      console.error('Error fetching unemployment data:', error);
      throw error;
    }
  }

  /**
   * Get 10-Year Treasury Rate data
   */
  async get10YearTreasuryData(months: number = 60): Promise<ChartDataPoint[]> {
    try {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setMonth(endDate.getMonth() - months);

      const fredData = await this.fetchSeries('DGS10', {
        limit: months * 1.5, // Account for weekends/holidays
        sortOrder: 'asc',
        observationStart: startDate.toISOString().split('T')[0],
        observationEnd: endDate.toISOString().split('T')[0]
      });

      return this.transformToChartData(fredData);
    } catch (error) {
      console.error('Error fetching 10-year treasury data:', error);
      throw error;
    }
  }

  /**
   * Get 3-Month Treasury Rate data
   */
  async get3MonthTreasuryData(months: number = 60): Promise<ChartDataPoint[]> {
    try {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setMonth(endDate.getMonth() - months);

      const fredData = await this.fetchSeries('DGS3MO', {
        limit: months * 1.5, // Account for weekends/holidays
        sortOrder: 'asc',
        observationStart: startDate.toISOString().split('T')[0],
        observationEnd: endDate.toISOString().split('T')[0]
      });

      return this.transformToChartData(fredData);
    } catch (error) {
      console.error('Error fetching 3-month treasury data:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const fredAPI = new FredAPIService();

// Export types for use in components
export type { ChartDataPoint, FredResponse, FredObservation };