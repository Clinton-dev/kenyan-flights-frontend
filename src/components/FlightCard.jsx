import { Plane, Clock, Calendar } from 'lucide-react';

const FlightCard = ({ flight }) => {
    const formatDateTime = (dateTimeStr) => {
        const dt = new Date(dateTimeStr);
        const time = dt.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
        const date = dt.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        });
        return { time, date };
    };

    const departure = formatDateTime(flight.departure_time);
    const arrival = formatDateTime(flight.arrival_time);

    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                    <Plane className="w-5 h-5 text-primary-500" />
                    <span className="font-semibold text-gray-800">{flight.flight_number}</span>
                </div>
                <div className="text-right">
                    <p className="text-2xl font-bold text-primary-600">{flight.price}</p>
                </div>
            </div>

            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-500">Departure</span>
                        </div>
                        <p className="text-xl font-semibold text-gray-800">{departure.time}</p>
                        <p className="text-sm text-gray-500">{departure.date}</p>
                    </div>

                    <div className="flex items-center px-4">
                        <div className="w-16 h-0.5 bg-gray-300"></div>
                        <Plane className="w-5 h-5 text-gray-400 mx-2" />
                        <div className="w-16 h-0.5 bg-gray-300"></div>
                    </div>

                    <div className="flex-1 text-right">
                        <div className="flex items-center justify-end space-x-2 mb-1">
                            <span className="text-sm text-gray-500">Arrival</span>
                            <Clock className="w-4 h-4 text-gray-400" />
                        </div>
                        <p className="text-xl font-semibold text-gray-800">{arrival.time}</p>
                        <p className="text-sm text-gray-500">{arrival.date}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FlightCard;