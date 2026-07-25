/**
 * Calculate the total range based on fuel efficiency and tank capacity
 * @param {number} mileage - Fuel efficiency in miles per gallon (MPG) or km/liter
 * @param {number} fuelTank - Total fuel tank capacity in gallons or liters
 * @param {number} currentFuel - Current fuel in the tank
 * @returns {object} Range calculation object
 */
export function calculateRange(mileage, fuelTank, currentFuel) {
  if (!mileage || !fuelTank || currentFuel < 0) {
    return null;
  }

  const maxRange = Math.round(mileage * fuelTank);
  const currentRange = Math.round(mileage * currentFuel);
  const fuelPercentage = Math.round((currentFuel / fuelTank) * 100);

  return {
    maxRange,
    currentRange,
    fuelPercentage,
    currentFuel,
    mileage,
    fuelTank,
  };
}

/**
 * Get fuel status based on current range
 * @param {number} currentRange - Current driving range
 * @param {number} maxRange - Maximum possible range
 * @returns {object} Status object with color and message
 */
export function getFuelStatus(currentRange, maxRange) {
  const percentage = (currentRange / maxRange) * 100;

  if (percentage >= 66) {
    return {
      status: "safe",
      label: "Safe",
      color: "success",
      message: "You have plenty of fuel for your journey",
    };
  } else if (percentage >= 10) {
    return {
      status: "warning",
      label: "Warning",
      color: "warning",
      message: "Consider refueling soon to avoid running out",
    };
  } else {
    return {
      status: "critical",
      label: "Critical",
      color: "critical",
      message: "Low fuel! Find a fuel station immediately",
    };
  }
}

/**
 * Calculate estimated time to refuel based on average speed
 * @param {number} currentRange - Current driving range
 * @param {number} avgSpeed - Average driving speed
 * @returns {number} Estimated time in hours
 */
export function estimateTimeToRefuel(currentRange, avgSpeed = 60) {
  if (!currentRange || !avgSpeed) return 0;
  return parseFloat((currentRange / avgSpeed).toFixed(1));
}

/**
 * Generate mock fuel stations for demo purposes
 * @param {number} lat - User's latitude
 * @param {number} lng - User's longitude
 * @returns {array} Array of fuel station objects
 */
export function generateNearbyFuelStations(lat = 0, lng = 0) {
  const stations = [
    {
      id: 1,
      name: "QuickFuel Station",
      distance: 2.3,
      lat: lat + 0.02,
      lng: lng + 0.01,
      price: 112,
    },
    {
      id: 2,
      name: "Fuel Express",
      distance: 5.7,
      lat: lat - 0.01,
      lng: lng + 0.02,
      price: 120,
    },
    {
      id: 3,
      name: "EcoFuel Hub",
      distance: 8.4,
      lat: lat + 0.03,
      lng: lng - 0.02,
      price: 109,
    },
    {
      id: 4,
      name: "TravelStop Gas",
      distance: 12.1,
      lat: lat - 0.02,
      lng: lng - 0.01,
      price: 111,
    },
    {
      id: 5,
      name: "Premium Fuel Depot",
      distance: 15.8,
      lat: lat + 0.04,
      lng: lng + 0.03,
      price: 115,
    },
  ];

  return stations.sort((a, b) => a.distance - b.distance);
}
