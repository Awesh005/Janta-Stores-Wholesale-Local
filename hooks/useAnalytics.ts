
import { useState, useEffect } from 'react';

export const useAnalytics = () => {
  const [visits, setVisits] = useState(0);

  useEffect(() => {
    // In a real production app, this would fetch from a database or analytics provider
    const count = parseInt(localStorage.getItem('janta_visits') || '1254');
    setVisits(count);
  }, []);

  return { visits };
};
