import FlightCard from './FlightCard';
import { PlaneTakeoff } from 'lucide-react';

const ResultsList = ({ flights }) => {
    if (!flights || flights.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <PlaneTakeoff className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No flights found</h3>
                <p className="text-gray-500">
                    Try adjusting your search criteria or selecting different dates.
                </p>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                    Available Flights
                </h2>
                <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
          {flights.length} {flights.length === 1 ? 'flight' : 'flights'} found
        </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {flights.map((flight, index) => (
                    <FlightCard key={`${flight.flight_number}-${index}`} flight={flight} />
                ))}
            </div>
        </div>
    );
};

export default ResultsList;