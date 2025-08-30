"use client";
import { useSearchParams } from 'next/navigation';
import { Card } from '../ui/card';
import { useState, useEffect } from 'react';

export default function Map() {
  const searchParams = useSearchParams(); // Use useSearchParams instead of useNavigation
  const [lat, setLat] = useState(30.66); // Initialize lat with default value
  const [lon, setLon] = useState(104.0633); // Initialize lon with default value

  // Extract lat and lon from the query parameters
  const latParam = searchParams.get('lat');
  const lonParam = searchParams.get('lon');

  // Update lat and lon if provided in the search parameters
  useEffect(() => {
    if (latParam && lonParam) {
      setLat(parseFloat(latParam)); // Convert the string to a number
      setLon(parseFloat(lonParam)); // Convert the string to a number
    }
  }, [latParam, lonParam]);

  // Construct the Google Maps URL based on the provided lat and lon
  const mapUrl = `https://openweathermap.org/weathermap?basemap=map&cities=true&layer=temperature&lat=${lat}&lon=${lon}&zoom=5`;

  return (
    <Card className="order-11 col-span-2 h-[35rem] overflow-hidden overscroll-contain p-0 md:p-0 xl:col-span-3">
      <iframe
        src={mapUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        title="Location Map"
      />
    </Card>
  );
}
