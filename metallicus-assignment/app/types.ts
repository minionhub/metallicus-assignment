export interface TVLChartDataPoint {
    date: string;
    depositTvl: number;
    borrowTvl: number;
  }
  
  export interface APYChartDataPoint {
    date: string;
    depositApy: number;
    borrowApy: number;
  }
  
  export interface TVLResponse {
    days: number;
    tokenSymbol: string;
    avgDepositTvl: number;
    avgBorrowTvl: number;
    chartData: TVLChartDataPoint[];
    lastUpdated: string;
  }
  
  export interface APYResponse {
    tokenSymbol: string;
    days: number;
    avgDepositApy: number;
    avgBorrowApy: number;
    chartData: APYChartDataPoint[];
    lastUpdated: string;
  }
  
  