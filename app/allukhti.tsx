


import React, { useMemo } from 'react';
import QuoteList from '../components/QuoteList';
import allData from '../constants/data.json';

export default function AllUkhtiPage() {
  const combinedData = useMemo(() => {
    return [
      ...(allData?.captions || []),
      ...(allData?.sera100 || []),
      ...(allData?.valentine || [])
    ];
  }, []);

  return <QuoteList data={combinedData} color="#2F353A" />;
}