import { useState, useEffect } from 'react';

export default function useGlobalWarmingData(apiUrl, dataKey) {
  const [data, setData] = useState({ latest: null, historical: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(apiUrl);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const json = await res.json();
        const rawData = json[dataKey] || [];
        if (!rawData.length) throw new Error(`No ${dataKey} data found.`);

        const chartData = rawData.map((item, i) => ({
          date: item.year 
            ? `${item.year}${item.month ? `-${String(item.month).padStart(2, '0')}` : ''}${item.day ? `-${String(item.day).padStart(2, '0')}` : ''}`
            : `Record ${i + 1}`,
          value: parseFloat(item.extent || item.average || item.co2 || item.methane || item.nitrous || 0),
        }));

        setData({ latest: rawData.at(-1), historical: chartData });
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [apiUrl, dataKey]);

  return { ...data, loading, error };
}
