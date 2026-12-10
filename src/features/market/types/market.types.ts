// export interface MarketQuote {
//     symbol: string;
//     price: number;
//     change: number;
//     change_percent: number;
//   }
  
//   export interface HistoricalPrice {
//     date: string;
//     open: number;
//     high: number;
//     low: number;
//     close: number;
//     volume: number;
//   }
  
//   export interface MarketHistory {
//     symbol: string;
//     data: HistoricalPrice[];
//   }
  
//   export interface CompanyData {
//     Symbol: string;
//     AssetType: string;
//     Name: string;
//     Description: string;
//     CIK: string;
//     Exchange: string;
//     Currency: string;
//     Country: string;
//     Sector: string;
//     Industry: string;
//     Address: string;
//     OfficialSite: string;
//     FiscalYearEnd: string;
//     LatestQuarter: string;
  
//     MarketCapitalization: string;
//     EBITDA: string;
//     PERatio: string;
//     PEGRatio: string;
//     BookValue: string;
//     DividendPerShare: string;
//     DividendYield: string;
//     EPS: string;
//     RevenuePerShareTTM: string;
//     ProfitMargin: string;
//     OperatingMarginTTM: string;
//     ReturnOnAssetsTTM: string;
//     ReturnOnEquityTTM: string;
  
//     RevenueTTM: string;
//     GrossProfitTTM: string;
//     DilutedEPSTTM: string;
  
//     QuarterlyEarningsGrowthYOY: string;
//     QuarterlyRevenueGrowthYOY: string;
  
//     AnalystTargetPrice: string;
//     AnalystRatingStrongBuy: string;
//     AnalystRatingBuy: string;
//     AnalystRatingHold: string;
//     AnalystRatingSell: string;
//     AnalystRatingStrongSell: string;
  
//     TrailingPE: string;
//     ForwardPE: string;
//     PriceToSalesRatioTTM: string;
//     PriceToBookRatio: string;
//     EVToRevenue: string;
//     EVToEBITDA: string;
  
//     Beta: string;
  
//     '52WeekHigh': string;
//     '52WeekLow': string;
//     '50DayMovingAverage': string;
//     '200DayMovingAverage': string;
  
//     SharesOutstanding: string;
//     SharesFloat: string;
  
//     PercentInsiders: string;
//     PercentInstitutions: string;
  
//     DividendDate: string;
//     ExDividendDate: string;
//   }
  
//   export interface CompanyResponse {
//     symbol: string;
//     data: CompanyData;
//   }



export interface MarketQuote {
  symbol: string;
  price: number;
  change: number;
  change_percent: number;
}

export interface HistoricalPrice {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface MarketHistory {
  symbol: string;
  data: HistoricalPrice[];
}

export interface CompanyData {
  symbol: string;
  price: number;
  marketCap: number;
  beta: number;
  lastDividend: number;
  range: string;
  change: number;
  changePercentage: number;
  volume: number;
  averageVolume: number;
  companyName: string;
  currency: string;
  cik: string;
  isin: string;
  cusip: string;
  exchangeFullName: string;
  exchange: string;
  industry: string;
  website: string;
  description: string;
  ceo: string;
  sector: string;
  country: string;
  fullTimeEmployees: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  image: string;
  ipoDate: string;
  defaultImage: boolean;
  isEtf: boolean;
  isActivelyTrading: boolean;
  isAdr: boolean;
  isFund: boolean;
}

export interface CompanyResponse {
  symbol: string;
  data: CompanyData;
}
