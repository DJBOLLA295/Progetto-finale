import React from 'react';
import Title from '../componets/Title';
import Text from '../componets/Text';
import CardContainer from '../componets/CardContainer';
import PageWrapper from '../componets/PageWrapper';
import DashboardLink from '../componets/DashboardLink'; 

function Home () {
  const dataOptions = [
    { name: 'Temperatura', path: '/temperature' },
    { name: 'Emissioni CO2', path: '/co2' },
    { name: 'Livelli Metano', path: '/methane' },
    { name: 'Livelli di Azoto', path: '/no2' },
    { name: 'Ghiaccio Artico', path: '/arctic-ice' },
  ];

  return (
    <PageWrapper>
      <CardContainer>
        <Title>Dashboard Dati Climatici</Title>
        <Text>Seleziona il dato che desideri visualizzare con grafici storici:</Text>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {dataOptions.map((option) => (
            <DashboardLink
              key={option.path} 
              to={option.path}
              data-testid={`nav-${option.path.substring(1)}`}>
              {option.name}   
            </DashboardLink>
          ))}
        </div>
      </CardContainer>
    </PageWrapper>
  );
};

export default Home;