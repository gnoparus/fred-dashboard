# FRED Economic Indicators Dashboard

A real-time economic data dashboard built with Next.js and the Federal Reserve Economic Data (FRED) API.

## Features

- **Real-time Economic Data**: Live data from the Federal Reserve Economic Data (FRED) API
- **Interactive Charts**: Powered by Recharts with responsive design
- **Key Economic Indicators**:
  - Consumer Price Index (CPI) - Inflation rates
  - Unemployment Rate
  - 10-Year Treasury Bond Yields
  - 3-Month Treasury Bill Rates
- **Professional Design**: Based on authentic FRED interface patterns
- **Mobile Responsive**: Works on desktop and mobile devices
- **Error Handling**: Graceful fallbacks and retry mechanisms

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd fred-dashboard
npm install
```

### 2. Get Your FRED API Key (Free)

1. Visit [FRED API Registration](https://research.stlouisfed.org/useraccount/apikeys)
2. Click "REGISTER" in the upper right corner
3. Create an account with just your email address and password
4. Once logged in, navigate to Account → API Keys
5. Request your free API key (32-character alphanumeric string)

### 3. Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` and replace `your_fred_api_key_here` with your actual FRED API key:
   ```
   NEXT_PUBLIC_FRED_API_KEY=your_actual_api_key_here
   ```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Data Sources

All economic data is sourced from the Federal Reserve Economic Data (FRED) API:

- **CPI Data**: Series ID `CPIAUCSL` (Consumer Price Index for All Urban Consumers)
- **Unemployment**: Series ID `UNRATE` (Unemployment Rate)
- **10-Year Treasury**: Series ID `DGS10` (10-Year Treasury Constant Maturity Rate)
- **3-Month Treasury**: Series ID `DGS3MO` (3-Month Treasury Constant Maturity Rate)

## API Usage

The dashboard respects FRED API rate limits (120 requests per 60 seconds for registered users). Data is automatically cached and updated as needed.

## Technologies Used

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Heroicons** - Icons
- **FRED API** - Economic data source

## Project Structure

```
fred-dashboard/
├── app/
│   ├── components/
│   │   └── Sidebar.tsx       # Navigation sidebar
│   ├── services/
│   │   └── fredAPI.ts        # FRED API integration
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # App layout
│   └── page.tsx              # Main dashboard
├── .env.local                # Environment variables (create this)
├── .env.example              # Environment template
└── README.md                 # This file
```

## Attribution

Data provided by Federal Reserve Economic Data (FRED), Federal Reserve Bank of St. Louis.

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
