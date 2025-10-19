import React from 'react';
import GlobalWarmingData from '../componets/GlobalWarmingData';

function ArcticIce() {
  return (
    <GlobalWarmingData
      apiUrl="https://global-warming.org/api/arctic-api"
      title="Ghiaccio Artico"
      dataKey="arcticData"
      unit="milioni di km²"
      description="Questa API fornisce dati storici sull'estensione del ghiaccio artico. I valori sono espressi in milioni di chilometri quadrati e mostrano l'andamento dell'estensione del ghiaccio nel tempo."
    />
  );
}

export default ArcticIce;
