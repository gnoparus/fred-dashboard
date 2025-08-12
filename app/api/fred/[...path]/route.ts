import { NextRequest, NextResponse } from 'next/server';

const FRED_API_BASE = 'https://api.stlouisfed.org/fred';

export async function GET(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  const { searchParams } = new URL(request.url);
  const apiKey = process.env.NEXT_PUBLIC_FRED_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: 'FRED API key not configured' },
      { status: 500 }
    );
  }

  try {
    // Construct the FRED API URL
    const path = params.path.join('/');
    const url = new URL(`${FRED_API_BASE}/${path}`);
    
    // Add API key and forward all query parameters
    url.searchParams.set('api_key', apiKey);
    searchParams.forEach((value, key) => {
      if (key !== 'api_key') {
        url.searchParams.set(key, value);
      }
    });

    // Make request to FRED API
    const response = await fetch(url.toString(), {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'FRED-Dashboard/1.0'
      }
    });

    if (!response.ok) {
      throw new Error(`FRED API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    // Return data with CORS headers
    return NextResponse.json(data, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  } catch (error) {
    console.error('Error fetching from FRED API:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch data from FRED API',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}