// SaafHawa - Basic Unit Tests
function getAQICategory(aqi){
  if(aqi <= 50) return "Good";
  if(aqi <= 100) return "Satisfactory";
  if(aqi <= 200) return "Moderate";
  if(aqi <= 300) return "Poor";
  if(aqi <= 400) return "Very Poor";
  return "Severe";
}
function getPurifierSuggestion(roomSqFt){
  if(roomSqFt <= 150) return "Small Purifier";
  if(roomSqFt <= 300) return "Medium Purifier";
  return "Large Purifier + 2 Plants";
}
console.assert(getAQICategory(45) === "Good", "AQI 45 should be Good");
console.assert(getAQICategory(180) === "Moderate", "AQI 180 should be Moderate");
console.assert(getAQICategory(350) === "Very Poor", "AQI 350 should be Very Poor");
console.assert(getAQICategory(450) === "Severe", "AQI 450 should be Severe");
console.assert(getPurifierSuggestion(100) === "Small Purifier", "Small room test failed");
console.assert(getPurifierSuggestion(400) === "Large Purifier + 2 Plants", "Large room test failed");
console.log("All SaafHawa tests passed");
