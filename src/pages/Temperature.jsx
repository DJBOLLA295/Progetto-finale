import React from 'react';
import GlobalWarmingData from '../componets/GlobalWarmingData';

function Temperature() {
  return (
    <GlobalWarmingData
      apiUrl="https://global-warming.org/api/temperature-api"
      title="Temperatura Globale"
      dataKey="result"
      unit="°C"
      description="Questa API fornisce dati storici globali sulla temperatura di terra e oceano. I valori sono in gradi Celsius e mostrano l'andamento delle temperature nel tempo."
    />
  );
}

export default Temperature;
