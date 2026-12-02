import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { portfolioApi } from '../services/api';
import { fallbackPortfolio } from '../assets/fallbackPortfolio';

const PortfolioContext = createContext(null);

export const PortfolioProvider = ({ children }) => {
  const [portfolio, setPortfolio] = useState(fallbackPortfolio);
  const [loading, setLoading] = useState(true);
  const [dataSource, setDataSource] = useState('fallback');

  const refreshPortfolio = useCallback(async () => {
    try {
      const response = await portfolioApi.getAll();
      if (response?.success && response?.data) {
        setPortfolio(response.data);
        setDataSource(response.source || 'database');
      }
    } catch {
      setDataSource('fallback');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPortfolio();
  }, [refreshPortfolio]);

  return (
    <PortfolioContext.Provider value={{ portfolio, loading, dataSource, refreshPortfolio }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
};
