# Kenya Flights Frontend

A modern, responsive React frontend for searching Kenya Airways flights using the Duffel API.

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd kenya-flights-frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment file**
```bash
cp .env.example .env
```

4. **Configure environment variables**
Edit `.env` and set your backend API URL:
```
VITE_API_BASE_URL=http://localhost:5000
```

## Development

Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:3000`

## Build for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
kenya-flights-frontend/
├── src/
│   ├── components/
│   │   ├── ErrorBanner.jsx      # Error message display
│   │   ├── FlightCard.jsx       # Individual flight result card
│   │   ├── Loader.jsx           # Loading spinner
│   │   ├── ResultsList.jsx      # Flight results container
│   │   └── SearchForm.jsx       # Search input form
│   ├── data/
│   │   └── airports.js          # Kenyan airports data
│   ├── services/
│   │   └── api.js               # API service layer
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # App entry point
│   └── index.css                # Global styles + Tailwind
├── .env.example                 # Environment template
├── tailwind.config.js           # Tailwind configuration
├── vite.config.js               # Vite configuration
└── package.json                 # Dependencies
```

## Usage

1. **Select Origin**: Choose departure airport from dropdown
2. **Select Destination**: Choose arrival airport from dropdown
3. **Pick Date**: Select departure date (must be today or future)
4. **Set Passengers**: Enter number of passengers (1-9)
5. **Search**: Click "Search Flights" button
6. **View Results**: Browse available flights with times and prices

## Component Details

### SearchForm
- Validates all inputs before submission
- Prevents past dates
- Ensures origin ≠ destination
- Shows inline error messages

### FlightCard
- Displays flight number, times, and price
- Formatted date/time display
- Visual flight path indicator
- Hover effects for better UX

### ResultsList
- Shows flight count badge
- "No flights found" message when empty
- Grid layout for consistent spacing

### Loader
- Animated plane icon
- Shows during API calls
- Prevents duplicate submissions

### ErrorBanner
- Dismissible error messages
- Clear error descriptions
- Red color scheme for visibility

## API Integration

The app connects to the backend via the `/searchFlights` endpoint:

**Request:**
```json
{
  "origin": "NBO",
  "destination": "MBA",
  "departure_date": "2025-10-10",
  "passengers": 1,
  "trip_type": "oneway"
}
```

**Response:**
```json
[
  {
    "flight_number": "KQ402",
    "departure_time": "2025-10-10T08:00:00",
    "arrival_time": "2025-10-10T09:15:00",
    "price": "KES 8,500"
  }
]
```

## Kenyan Airports Supported

- **NBO** - Nairobi (Jomo Kenyatta International)
- **MBA** - Mombasa (Moi International)
- **KIS** - Kisumu International
- **ELD** - Eldoret International
- **MYD** - Malindi
- **LAU** - Lamu (Manda)
- **WIL** - Nairobi (Wilson)
- And more...

## Responsive Design

The app is fully responsive with breakpoints for:
- **Mobile**: < 768px (single column layout)
- **Tablet**: 768px - 1024px (2 column form)
- **Desktop**: > 1024px (4 column form)

## Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Set environment variable in Vercel dashboard:
   - `VITE_API_BASE_URL` = your production backend URL

### Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to Netlify

3. Set environment variable:
   - `VITE_API_BASE_URL` = your production backend URL

## Troubleshooting

### API Connection Issues
- Verify backend is running on correct port
- Check CORS configuration on backend
- Ensure `.env` file has correct API URL

### Build Errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`

### Styling Issues
- Ensure Tailwind CSS is properly configured
- Check `tailwind.config.js` content paths
- Verify `index.css` imports Tailwind directives

## Future Enhancements

- [ ] Round-trip flight support
- [ ] Multi-city search
- [ ] Price filtering
- [ ] Time of day filtering
- [ ] Flight sorting (price, time, duration)
- [ ] Save search history
- [ ] Bookmark favorite routes
- [ ] Flight comparison view
- [ ] Mobile app (React Native)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC

## Author

Clinton-dev

## Contact

For professional architecture development help, visit [sammuti.com](https://sammuti.com)

---

**Note**: This is an MVP. The app currently supports one-way flights only. Round-trip functionality will be added in future iterations. Features

- 🔍 **Flight Search**: Search for one-way flights across Kenyan airports
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- ⚡ **Fast Performance**: Built with Vite for lightning-fast development and builds
- 🎨 **Modern UI**: Styled with Tailwind CSS for a clean, professional look
- ✅ **Form Validation**: Client-side validation for all search parameters
- 🔄 **Loading States**: Visual feedback during API calls
- ⚠️ **Error Handling**: User-friendly error messages

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **Lucide React** - Beautiful icons

## Prerequisites

- Node.js 18+ installed
- Backend API running (see backend documentation)

##