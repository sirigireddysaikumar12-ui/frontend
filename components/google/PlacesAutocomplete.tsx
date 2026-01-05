"use client";

import { useEffect, useRef } from "react";

type Props = {
  onSelect: (place: {
    place_id: string;
    name: string;
    address: string;
  }) => void;
  onEnter?: () => void;
};

export default function PlacesAutocomplete({ onSelect, onEnter }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!window.google || !inputRef.current) return;

    const autocomplete = new window.google.maps.places.Autocomplete(
      inputRef.current,
      {
        types: ["establishment"],
        fields: ["place_id", "name", "formatted_address"],
      }
    );

    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      if (!place.place_id) return;

      onSelect({
        place_id: place.place_id,
        name: place.name || "",
        address: place.formatted_address || "",
      });
    });
  }, [onSelect]);

  return (
    <input
      ref={inputRef}
      placeholder="Search your business name"
      onKeyDown={(e) => {
        if (e.key === "Enter" && onEnter) {
          e.preventDefault();
          onEnter();
        }
      }}
      className="w-full p-3 rounded-lg bg-black/40 border border-white/20 text-white"
    />
  );
}
