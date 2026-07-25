import { useState } from "react";
import { AlertCircle, MapPin } from "lucide-react";
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from "@react-google-maps/api";

export default function Map({ stations = [], hasApiKey = false, userLocation = null }) {

  const [selectedMarker, setSelectedMarker] = useState(null);

  const mapApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: mapApiKey || "",
    libraries: ["places"],
  });

  const mapCenter = userLocation
    ? { lat: userLocation.lat, lng: userLocation.lng }
    : { lat: 23.183933, lng: 79.908030 };

  const mapOptions = {
    zoom: 13,
    center: mapCenter,
    mapTypeControl: false,
    fullscreenControl: false,
    streetViewControl: false,
    zoomControl: true,
    gestureHandling: "greedy",
    styles: [
      {
        featureType: "all",
        elementType: "geometry.fill",
        stylers: [{ color: "#f5f5f5" }],
      },
      {
        featureType: "water",
        elementType: "geometry.fill",
        stylers: [{ color: "#c7e4f3" }],
      },
      {
        featureType: "poi",
        elementType: "geometry.fill",
        stylers: [{ color: "#f0f0f0" }],
      },
    ],
  };

  if (!isLoaded || !mapApiKey) {
    return (
      <div className="w-full bg-secondary rounded-lg p-8 border border-border flex flex-col items-center justify-center min-h-96">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-warning/10 rounded-full mb-4">
            <AlertCircle className="w-8 h-8 text-warning" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            NO API KEY FOUND
          </h3>
          <div className="bg-muted/50 rounded p-4 text-sm text-muted-foreground font-mono max-w-sm">
            <p className="mb-2">Check ur Api</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-secondary rounded-lg border border-border overflow-hidden">
      <div className="relative w-full">

        {/* Google Map */}
        <div className="w-full h-96 rounded-lg overflow-hidden border border-border">
          <GoogleMap mapContainerStyle={{ width: "100%", height: "100%" }} options={mapOptions}>
            
            {/* User Location Marker */}
            {userLocation && (
              <Marker
                position={mapCenter}
                title="Your Location"
                icon={{
                  
                  fillColor: "hsl(var(--primary))",
                  fillOpacity: 1,
                  scale: 2,
                  strokeColor: "white",
                  strokeWeight: 2,
                  anchor: { x: 12, y: 24 },
                }}
              />
            )}
            
          </GoogleMap>
        </div>

        {/* Fuel stations list */}
        {stations.length > 0 && (
          <div className="p-6">
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Nearby Fuel Stations
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <p>##LIST</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
