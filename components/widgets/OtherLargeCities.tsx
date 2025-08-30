"use client"
"use client";
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

// Function to fetch flood information
const fetchFloodInformation = async (lat: number, lon: number) => {
  try {
    const response = await fetch(`https://flood-api.open-meteo.com/v1/flood?latitude=${lat}&longitude=${lon}&daily=river_discharge`);
    if (!response.ok) {
      throw new Error('Failed to fetch flood information');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

// Function to fetch wave information
const fetchWaveInformation = async (lat: number, lon: number) => {
  try {
    const response = await fetch(`https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lon}&hourly=wave_height&forecast_hours=24`);
    if (!response.ok) {
      throw new Error('Failed to fetch wave information');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export default function Map() {
  const searchParams = useSearchParams();
  const [floodInformation, setFloodInformation] = useState<any>(null);
  const [waveInformation, setWaveInformation] = useState<any>(null);
  const [lat, setLat] = useState(28.599998); // Initialize lat with default value
  const [lon, setLon] = useState(77.20001); // Initialize lon with default value

  useEffect(() => {
    const latParam = searchParams.get('lat');
    const lonParam = searchParams.get('lon');

    // Convert latParam and lonParam to numbers or use default values if they are null
    const latValue = latParam ? parseFloat(latParam) : 28.599998;
    const lonValue = lonParam ? parseFloat(lonParam) : 77.20001;

    const fetchFloodData = async (lat: number, lon: number) => {
      const data = await fetchFloodInformation(lat, lon);
      setFloodInformation(data);
    };

    const fetchWaveData = async (lat: number, lon: number) => {
      const data = await fetchWaveInformation(lat, lon);
      setWaveInformation(data);
    };

    fetchFloodData(latValue, lonValue);
    fetchWaveData(latValue, lonValue);
  }, [searchParams]);

  return (
    <div className="relative rounded-xl order-last border bg-card p-4 text-card-foreground shadow-sm md:p-4">
      <div className="flex items-center space-x-2">
        <i><svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 invert dark:invert-0"><path d="M8 2V5" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"></path><path d="M16 2V5" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"></path><path d="M3.5 9.08984H20.5" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"></path><path d="M21 8.5V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"></path><path d="M15.6947 13.7002H15.7037" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><path d="M15.6947 16.7002H15.7037" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><path d="M11.9955 13.7002H12.0045" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><path d="M11.9955 16.7002H12.0045" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><path d="M8.29431 13.7002H8.30329" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><path d="M8.29431 16.7002H8.30329" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg></i>
        <h3 className="flex flex-col text-sm font-semibold dark:text-neutral-400 md:text-base md:font-medium">5 Days Flood & Wave </h3>
      </div>
      {floodInformation && waveInformation ? (
        <div className="h-full w-full overflow-y-auto">
          <ul>
            {[...Array(5)].map((_, index) => (
              <li key={index} className='bg-card p-1 text-card-foreground shadow-sm rounded-xl mb-1'>
                <p>Date: {floodInformation.daily.time[index]}</p>
                <p>River Discharge: {floodInformation.daily.river_discharge[index]} m³/s</p>
                <p>Wave Height: {waveInformation.hourly.wave_height[index]} m</p>
                <div data-orientation="horizontal" role="none" className="shrink-0 bg-border h-[1px] w-full mt-3"></div>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>Loading Information... Otherwise No Data</p>
      )}
    </div>
  );
}

