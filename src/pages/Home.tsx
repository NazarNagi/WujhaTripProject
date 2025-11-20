import useFetch from '../hooks/useFetch';
import { API_ENDPOINTS } from '../services/apiClient';
import './Home.css';

function Home() {
  const { data, isLoading } = useFetch(API_ENDPOINTS.health);

  return (
    <section className="home">
      <div>
        <p className="eyebrow">Dashboard</p>
        <h1>Welcome to ProtoTypeWujha</h1>
        <p className="lead">
          Use this skeleton to jumpstart product experiments. Wire in real data,
          swap UI components, and ship MVPs faster.
        </p>
      </div>
      <div className="status-card">
        <p className="label">API status</p>
        <p className="status">{isLoading ? 'Checking...' : data?.message ?? 'Offline'}</p>
      </div>
    </section>
  );
}

export default Home;
