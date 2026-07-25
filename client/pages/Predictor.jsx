import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft, Fuel, MapPin, Zap, TrendingUp } from "lucide-react";
import {
  calculateRange,
  getFuelStatus,
  estimateTimeToRefuel,
  generateNearbyFuelStations,
} from "../utils/fuelCalculator";
import Map from "../components/Map";
import Header from "../components/Header";

export default function Predictor() {
  const [formData, setFormData] = useState({
    mileage: "",
    fuelTank: "",
    currentFuel: "",
    unitSystem: "metric", // imperial (MPG, gallons) or metric (km/l, liters)
  });

  const [prediction, setPrediction] = useState(null);
  const [fuelStatus, setFuelStatus] = useState(null);
  const [nearbyStations, setNearbyStations] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  // Check for map API key on mount
  useEffect(() => {
    const mapApiKey = import.meta.env.VITE_MAP_API_KEY;
    setHasApiKey(!!mapApiKey);

    // Try to get user's geolocation
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          // Geolocation denied or unavailable - use default location
          setUserLocation({ lat: 23.183933, lng: 79.908030 });
        }
      );
    } else {
      setUserLocation({ lat: 23.183933, lng: 79.908030 });
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUnitChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      unitSystem: e.target.value,
      mileage: "",
      fuelTank: "",
      currentFuel: "",
    }));
    setPrediction(null);
    setFuelStatus(null);
    setShowAlert(false);
  };

  const handleCalculate = (e) => {
    e.preventDefault();

    const { mileage, fuelTank, currentFuel } = formData;

    if (!mileage || !fuelTank || currentFuel === "") {
      alert("Please fill in all required fields");
      return;
    }

    const mileageNum = parseFloat(mileage);
    const fuelTankNum = parseFloat(fuelTank);
    const currentFuelNum = parseFloat(currentFuel);

    if (mileageNum <= 0 || fuelTankNum <= 0 || currentFuelNum < 0) {
      alert("Please enter valid positive numbers");
      return;
    }

    if (currentFuelNum > fuelTankNum) {
      alert("Current fuel cannot exceed tank capacity");
      return;
    }

    const result = calculateRange(mileageNum, fuelTankNum, currentFuelNum);
    setPrediction(result);

    const status = getFuelStatus(result.currentRange, result.maxRange);
    setFuelStatus(status);

    if (status.status === "critical") {
      setShowAlert(true);
    }

    // Generate nearby stations
    if (userLocation) {
      const stations = generateNearbyFuelStations(
        userLocation.lat,
        userLocation.lng
      );
      setNearbyStations(stations);
    }
  };

  const handleReset = () => {
    setFormData({
      mileage: "",
      fuelTank: "",
      currentFuel: "",
      unitSystem: formData.unitSystem,
    });
    setPrediction(null);
    setFuelStatus(null);
    setShowAlert(false);
  };

  const unitLabels = {
    metric: { mileage: "KM/L", tank: "Liters", distance: "KM" },
  };

  const units = unitLabels[formData.unitSystem];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="card-default p-8 sticky top-24 border-l-4 border-l-primary shadow-lg">
              <div className="flex items-center gap-2 mb-6">
                <Fuel className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">
                  Predict Range
                </h2>
              </div>

              <form onSubmit={handleCalculate} className="space-y-5">
                {/* Unit Selection */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Measurement System
                  </label>
                  <select
                    value={formData.unitSystem}
                    onChange={handleUnitChange}
                    className="input-field"
                  >
                    
                    <option value="metric">Metric (KM/L, Liters, KM)</option>
                  </select>
                </div>

                {/* Mileage Input */}
                <div>
                  <label htmlFor="mileage" className="block text-sm font-medium text-foreground mb-2">
                    Fuel Efficiency ({units.mileage})
                  </label>
                  <input
                    id="mileage"
                    type="number"
                    name="mileage"
                    placeholder={`e.g., ${units.mileage === "KmPL" ? "25" : "10"}`}
                    value={formData.mileage}
                    onChange={handleInputChange}
                    step="0.1"
                    min="0"
                    className="input-field"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    How far your vehicle travels per unit of fuel
                  </p>
                </div>

                {/* Fuel Tank Input */}
                <div>
                  <label htmlFor="fuelTank" className="block text-sm font-medium text-foreground mb-2">
                    Total Tank Capacity ({units.tank})
                  </label>
                  <input
                    id="fuelTank"
                    type="number"
                    name="fuelTank"
                    placeholder={`e.g., ${units.tank === "Litre" ? "15" : "55"}`}
                    value={formData.fuelTank}
                    onChange={handleInputChange}
                    step="0.1"
                    min="0"
                    className="input-field"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Maximum fuel capacity of your tank
                  </p>
                </div>

                {/* Current Fuel Input */}
                <div>
                  <label htmlFor="currentFuel" className="block text-sm font-medium text-foreground mb-2">
                    Current Fuel Level ({units.tank})
                  </label>
                  <input
                    id="currentFuel"
                    type="number"
                    name="currentFuel"
                    placeholder={`e.g., ${units.tank === "Litre" ? "8" : "30"}`}
                    value={formData.currentFuel}
                    onChange={handleInputChange}
                    step="0.1"
                    min="0"
                    className="input-field"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    How much fuel is currently in your tank
                  </p>
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <button type="submit" className="btn-primary">
                    Calculate
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-secondary"
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Critical Alert */}
            {showAlert && fuelStatus?.status === "critical" && (
              <div className="bg-critical/10 border-l-4 border-critical rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <AlertCircle className="w-6 h-6 text-critical flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-critical mb-1">
                      ⚠️ CRITICAL FUEL ALERT
                    </h3>
                    <p className="text-critical/80">
                      Your fuel level is critically low. Find a fuel station
                      immediately to avoid running out of fuel on the road.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {prediction && (
              <>
                {/* Range Overview Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Current Range Card */}
                  <div className="card-default p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12" />
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-5 h-5 text-primary" />
                        <p className="text-sm font-medium text-muted-foreground">
                          Current Range
                        </p>
                      </div>
                      <p className="text-4xl font-bold text-primary mb-2">
                        {prediction.currentRange}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {units.distance} you can drive right now
                      </p>
                    </div>
                  </div>

                  {/* Max Range Card */}
                  <div className="card-default p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12" />
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-5 h-5 text-primary" />
                        <p className="text-sm font-medium text-muted-foreground">
                          Maximum Range
                        </p>
                      </div>
                      <p className="text-4xl font-bold text-primary mb-2">
                        {prediction.maxRange}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {units.distance} with full tank
                      </p>
                    </div>
                  </div>
                </div>

                {/* Status & Details */}
                <div className="card-default p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                    {/* Fuel Status */}
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Fuel Status
                      </p>
                      <div className={`badge-${fuelStatus.color}`}>
                        {fuelStatus.label}
                      </div>
                      <p className="text-sm text-muted-foreground mt-3">
                        {fuelStatus.message}
                      </p>
                    </div>

                    {/* Fuel Percentage */}
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Tank Level
                      </p>
                      <div className="relative h-8 bg-secondary rounded-full overflow-hidden border border-border">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-primary/70 transition-all duration-500"
                          style={{
                            width: `${Math.min(prediction.fuelPercentage, 100)}%`,
                          }}
                        />
                        <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-foreground">
                          {prediction.fuelPercentage}%
                        </span>
                      </div>
                    </div>

                    {/* Time to Refuel */}
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Est. Time to Refuel*
                      </p>
                      <p className="text-2xl font-bold text-primary mb-1">
                        {estimateTimeToRefuel(prediction.currentRange, 80)}h
                      </p>
                      <p className="text-xs text-muted-foreground">
                        At 80 {units.distance}/h average
                      </p>
                    </div>
                  </div>

                  {/* Vehicle Details */}
                  <div className="border-t border-border pt-6">
                    <h3 className="font-semibold text-foreground mb-4">
                      Vehicle Details
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Efficiency</p>
                        <p className="font-semibold text-foreground">
                          {prediction.mileage} {units.mileage}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Tank Capacity</p>
                        <p className="font-semibold text-foreground">
                          {prediction.fuelTank} {units.tank}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Current Fuel</p>
                        <p className="font-semibold text-foreground">
                          {prediction.currentFuel} {units.tank}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Empty Distance</p>
                        <p className="font-semibold text-foreground">
                          {Math.round(prediction.mileage * 0.1)} {units.distance}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map Section */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">
                      Nearby Fuel Stations
                    </h3>
                  </div>
                  <Map
                    stations={nearbyStations}
                    hasApiKey={hasApiKey}
                    userLocation={userLocation}
                  />
                </div>
              </>
            )}

            {!prediction && (
              <div className="card-default p-12 text-center bg-gradient-to-br from-primary/5 to-background border border-primary/20">
                <div className="w-20 h-20 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Fuel className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Get Your Range Prediction
                </h3>
                <p className="text-muted-foreground mb-6">
                  Enter your vehicle's fuel efficiency, tank capacity, and current fuel level to unlock Tripxy's smart predictions and nearby fuel station recommendations.
                </p>
                <div className="bg-white/50 dark:bg-white/10 rounded-lg p-4 inline-block">
                  <p className="text-sm text-muted-foreground">👈 Fill in the form on the left to begin</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
