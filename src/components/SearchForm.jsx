import { useState } from 'react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import {KENYAN_AIRPORTS} from "../../data/airports.js";

const SearchForm = ({ onSearch, isLoading }) => {
    const [formData, setFormData] = useState({
        origin: '',
        destination: '',
        departure_date: '',
        passengers: 1,
        trip_type: 'oneway'
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'passengers' ? parseInt(value) || 1 : value
        }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.origin) {
            newErrors.origin = 'Origin is required';
        }
        if (!formData.destination) {
            newErrors.destination = 'Destination is required';
        }
        if (formData.origin && formData.destination && formData.origin === formData.destination) {
            newErrors.destination = 'Destination must be different from origin';
        }
        if (!formData.departure_date) {
            newErrors.departure_date = 'Departure date is required';
        }
        if (formData.passengers < 1) {
            newErrors.passengers = 'At least 1 passenger required';
        }

        const selectedDate = new Date(formData.departure_date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            newErrors.departure_date = 'Departure date cannot be in the past';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validate()) {
            onSearch(formData);
        }
    };

    const minDate = new Date().toISOString().split('T')[0];

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Search Flights</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        <MapPin className="inline w-4 h-4 mr-1" />
                        From
                    </label>
                    <select
                        name="origin"
                        value={formData.origin}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                            errors.origin ? 'border-red-500' : 'border-gray-300'
                        }`}
                    >
                        <option value="">Select origin</option>
                        {KENYAN_AIRPORTS.map(airport => (
                            <option key={airport.code} value={airport.code}>
                                {airport.code} - {airport.name.split(' - ')[0]}
                            </option>
                        ))}
                    </select>
                    {errors.origin && (
                        <p className="text-red-500 text-xs mt-1">{errors.origin}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        <MapPin className="inline w-4 h-4 mr-1" />
                        To
                    </label>
                    <select
                        name="destination"
                        value={formData.destination}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                            errors.destination ? 'border-red-500' : 'border-gray-300'
                        }`}
                    >
                        <option value="">Select destination</option>
                        {KENYAN_AIRPORTS.map(airport => (
                            <option key={airport.code} value={airport.code}>
                                {airport.code} - {airport.name.split(' - ')[0]}
                            </option>
                        ))}
                    </select>
                    {errors.destination && (
                        <p className="text-red-500 text-xs mt-1">{errors.destination}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Calendar className="inline w-4 h-4 mr-1" />
                        Departure Date
                    </label>
                    <input
                        type="date"
                        name="departure_date"
                        value={formData.departure_date}
                        onChange={handleChange}
                        min={minDate}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                            errors.departure_date ? 'border-red-500' : 'border-gray-300'
                        }`}
                    />
                    {errors.departure_date && (
                        <p className="text-red-500 text-xs mt-1">{errors.departure_date}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Users className="inline w-4 h-4 mr-1" />
                        Passengers
                    </label>
                    <input
                        type="number"
                        name="passengers"
                        value={formData.passengers}
                        onChange={handleChange}
                        min="1"
                        max="9"
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                            errors.passengers ? 'border-red-500' : 'border-gray-300'
                        }`}
                    />
                    {errors.passengers && (
                        <p className="text-red-500 text-xs mt-1">{errors.passengers}</p>
                    )}
                </div>
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className={`w-full bg-primary-600 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 ${
                    isLoading
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'hover:bg-primary-700'
                }`}
            >
                <Search className="w-5 h-5" />
                <span>{isLoading ? 'Searching...' : 'Search Flights'}</span>
            </button>
        </form>
    );
};

export default SearchForm;