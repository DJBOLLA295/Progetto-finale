import Title from '../componets/Title';
import Loading from '../componets/Loading';
import Error from '../componets/Error';
import PageWrapper from '../componets/PageWrapper';
import CardContainer from '../componets/CardContainer';
import Text from '../componets/Text';
import HistoricalChart from './HistoricalChart';
import useGlobalWarmingData from './useGlobalWarmingData';

export default function GlobalWarmingData({ apiUrl, title, dataKey, unit, description }) {
  const { latest, historical, loading, error } = useGlobalWarmingData(apiUrl, dataKey);

  if (loading) return <Loading />;
  if (error) return <Error message={error.message} />;

  return (
    <PageWrapper>
      <CardContainer>
        <Title>{title}</Title>

        {latest ? (
          <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-800 p-6 rounded-lg shadow-md mb-8">
            <Text>Il valore più recente di {title.toLowerCase()} è:</Text>
            <div className="text-2xl font-bold my-2">
              {parseFloat(latest.extent || latest.average || latest.co2 || latest.methane || latest.nitrous || 0).toFixed(2)} {unit}
            </div>
            <Text className="text-sm">
              (Data: {[latest.day, latest.month, latest.year].filter(Boolean).join('/')})
            </Text>
          </div>
        ) : (
          <Text>Nessun dato recente disponibile.</Text>
        )}

        {historical.length > 0 && (
          <>
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Andamento Storico</h3>
            <HistoricalChart data={historical} title={title} unit={unit} />
            <p className="text-xs text-gray-600 mt-2">
              Grafico basato su {historical.length} punti dati storici
            </p>
          </>
        )}

        <Text className="mt-4">
          Dati forniti da <a href="https://global-warming.org" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">global-warming.org</a>.
          <br />
          {description}
        </Text>
      </CardContainer>
    </PageWrapper>
  );
}
