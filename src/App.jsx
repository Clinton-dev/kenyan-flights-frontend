import { useState } from 'react';
import SearchForm from './components/SearchForm';
import ResultsList from './components/ResultsList';
import Loader from './components/Loader';
import ErrorBanner from './components/ErrorBanner';
import { Plane } from 'lucide-react';
import {searchFlights} from "../services/api.js";

function App() {
    const [flights, setFlights] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSearch = async (searchParams) => {
        setIsLoading(true);
        setError(null);
        setFlights(null);

        try {
            const results = await searchFlights(searchParams);
            setFlights(results);
        } catch (err) {
            setError(err.message || 'Failed to fetch flights. Please try again.');
            setFlights(null);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="container mx-auto px-4 py-8 max-w-6xl">
                <header className="text-center mb-8">
                    <div className="flex items-center justify-center mb-4">
                        <Plane className="w-12 h-12 text-primary-600 mr-3" />
                        <h1 className="text-4xl font-bold text-gray-800">
                            Kenya Flight Search
                        </h1>
                    </div>
                    <p className="text-gray-600">
                        Find the best flights across Kenya with Kenya Airways
                    </p>
                </header>

                <SearchForm onSearch={handleSearch} isLoading={isLoading} />

                {error && (
                    <ErrorBanner
                        message={error}
                        onClose={() => setError(null)}
                    />
                )}

                {isLoading && <Loader />}

                {!isLoading && flights && <ResultsList flights={flights} />}
            </div>

            <footer className="text-center py-6 text-gray-600 text-sm">
                <p>© 2025 Kenya Flight Search | Powered by Duffel API</p>
            </footer>
        </div>
    );
}

export default App;