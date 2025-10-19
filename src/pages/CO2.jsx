import React from 'react';
import GlobalWarmingData from '../componets/GlobalWarmingData';

function CO2() {
  return (
    <GlobalWarmingData
      apiUrl="https://global-warming.org/api/co2-api"
      title="CO2 Atmosferica"
      dataKey="co2"
      unit="ppm"
      description="Questa API fornisce dati storici sull'anidride carbonica (CO2) atmosferica. I valori sono in parti per milione (ppm) e mostrano l'evoluzione delle concentrazioni di CO2 nel tempo."
    />
  );
}

export default CO2;
