import QuoteList from '../components/QuoteList';
import allData from '../constants/data.json';

export default function Page() {
  return <QuoteList data={allData.sera100} color="#7B61FF" />;
}