import { Plane } from 'lucide-react';

const Loader = () => {
    return (
        <div className="flex flex-col items-center justify-center py-12">
            <div className="relative">
                <Plane className="w-12 h-12 text-primary-500 animate-bounce" />
            </div>
            <p className="mt-4 text-gray-600">Searching for flights...</p>
        </div>
    );
};

export default Loader;