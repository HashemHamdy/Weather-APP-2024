"use client"

import { useEffect, useState } from "react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import usePlacesAutocomplete, {
  getGeocode,
  getLatLng,
} from "use-places-autocomplete"
import { Button } from "./ui/button"
import { useRouter } from "next/navigation"
import { useWeatherStore } from "@/lib/store"
import { OTHER_LARGE_CITIES } from "@/lib/config"
import worldCities from "@/lib/worldcities.json";


export function CommandDialogDemo() {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();
  const { setLatAndLng, setCity } = useWeatherStore();


  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const {
    ready,
    value,
    suggestions: { status, data },
    setValue,
    clearSuggestions,
  } = usePlacesAutocomplete({
    callbackName: "YOUR_CALLBACK_NAME",
    requestOptions: {
      types: ["(cities)"],
    },
    debounce: 300,
  })

  const handleSelect = ({ city, country, lat, lon }: any) => () => {
    setCity(city + ", " + country);
    setSearchValue(city + ", " + country); // Set search value to display in input
    setOpen(false);
    setLatAndLng(lat.toString(), lon.toString());
    router.push(`/search?lat=${lat}&lon=${lon}`);
  };
  const filteredCities = worldCities.filter((city) =>
    `${city.city}, ${city.country}`.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <>
      <Button
        variant={"outline"}
        size={"lg"}
        onClick={() => setOpen(true)}
        className="h-9 w-full whitespace-nowrap px-4"
      >
        <p className="text-sm text-muted-foreground">Search city or Country...</p>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder="Search city or Country..."
          value={searchValue}
          onValueChange={setSearchValue}
        />
        <CommandList>
        {filteredCities.slice(0, 5).map((city, index) => (            <CommandItem
              key={index}
              onSelect={handleSelect({
                city: city.city,
                country: city.country,
                lat: city.lat,
                lon: city.lon,
              })}
            >
              {`${city.city}, ${city.country}`}
            </CommandItem>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}                    
