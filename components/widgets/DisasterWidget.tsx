"use client"
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface EarthquakeProperties {
  mag: number;
  place: string;
  time: number;
}

interface EarthquakeFeature {
  properties: EarthquakeProperties;
}

const DisasterWidget: React.FC = () => {
  const [earthquakeData, setEarthquakeData] = useState<EarthquakeFeature[]>([]);

  useEffect(() => {
    const fetchEarthquakeData = () => {
      fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson')
        .then(response => {
          if (!response.ok) {
            throw new Error('Failed to fetch earthquake data');
          }
          return response.json();
        })
        .then(data => {
          setEarthquakeData(data.features);
        })
        .catch(error => {
          console.error(error);
        });
    };
  
    fetchEarthquakeData();
  }, []);

  // Filter the two most recent earthquake records
  const recentEarthquakes = earthquakeData.slice(0, 3);

  return (
    <div className="h-fit shrink-0">
      <Card className="h-fit shrink-0">
        <CardHeader>
          <CardTitle>
          <i>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 invert dark:invert-0"
              >
                <path
                  d="M8 2V5"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 2V5"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3.5 9.08984H20.5"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 8.5V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15.6947 13.7002H15.7037"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15.6947 16.7002H15.7037"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.9955 13.7002H12.0045"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.9955 16.7002H12.0045"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.29431 13.7002H8.30329"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.29431 16.7002H8.30329"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </i>
            Recent Earthquakes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-base font-normal md:mb-1">
          {recentEarthquakes.map((earthquake, index) => (
            <div key={index} className="bg-card p-1 text-card-foreground shadow-sm rounded-xl mb-4">
              <span className="block text-sm">
                <strong>Magnitude:</strong> {earthquake.properties.mag}
              </span>
              <span className="block text-sm">
                <strong>Location:</strong> {earthquake.properties.place}
              </span>
              <span className="block text-sm">
                <strong>Time (UTC):</strong> {new Date(earthquake.properties.time).toUTCString()}
                <div data-orientation="horizontal" role="none" className="shrink-0 bg-border h-[1px] w-full mt-1"></div>
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default DisasterWidget;
