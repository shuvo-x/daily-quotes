import QuoteList from '../components/QuoteList';
import allData from '../constants/data.json';

export default function Page() {
  return <QuoteList data={allData.valentine} color="#E9438D" />;
}