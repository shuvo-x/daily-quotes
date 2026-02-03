import QuoteList from '../components/QuoteList';
import allData from '../constants/data.json';

export default function Page() {
  return <QuoteList data={allData.captions} color="#3F51B5" />;
}