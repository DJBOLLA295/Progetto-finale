import React from 'react';
import GlobalWarmingData from '../componets/GlobalWarmingData';

function NO2() {
  return (
    <GlobalWarmingData
      apiUrl="https://global-warming.org/api/nitrous-oxide-api"
      title="Ossido di Azoto Atmosferico"
      dataKey="nitrous"
      unit="ppb"
      description="Questa API fornisce dati storici sull'ossido di azoto (N2O) atmosferico. I valori sono in parti per miliardo (ppb) e mostrano l'evoluzione delle concentrazioni di N2O nel tempo."
    />
  );
}

export default NO2;