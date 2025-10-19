import React from 'react';
import GlobalWarmingData from '../componets/GlobalWarmingData';

function Methane() {
  return (
    <GlobalWarmingData
      apiUrl="https://global-warming.org/api/methane-api"
      title="Metano Atmosferico"
      dataKey="methane"
      unit="ppb"
      description="Questa API fornisce dati storici sul metano (CH4) atmosferico. I valori sono in parti per miliardo (ppb) e mostrano l'andamento delle concentrazioni di metano nel tempo."
    />
  );
}

export default Methane;
