// SaafHawa - Unit Tests using Node built-in test runner
const { test } = require('node:test');
const assert = require('node:assert');

function getAQICategory(aqi) {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Satisfactory";
  if (aqi <= 200) return "Moderate";
  if (aqi <= 300) return "Poor";
  if (aqi <= 400) return "Very Poor";
  return "Severe";
}

function getPurifierSuggestion(roomSqFt) {
  if (roomSqFt <= 150) return "Small Purifier";
  if (roomSqFt <= 300) return "Medium Purifier";
  return "Large Purifier + 2 Plants";
}

function isSafeToGoOut(aqi, group) {
  if (group === "asthma" && aqi > 100) return false;
  if (group === "elderly" && aqi > 150) return false;
  if (aqi > 200) return false;
  return true;
}

test('AQI 45 should be Good', () => {
  assert.strictEqual(getAQICategory(45), "Good");
});

test('AQI 180 should be Moderate', () => {
  assert.strictEqual(getAQICategory(180), "Moderate");
});

test('AQI 350 should be Very Poor', () => {
  assert.strictEqual(getAQICategory(350), "Very Poor");
});

test('AQI 450 should be Severe', () => {
  assert.strictEqual(getAQICategory(450), "Severe");
});

test('Small room needs Small Purifier', () => {
  assert.strictEqual(getPurifierSuggestion(100), "Small Purifier");
});

test('Large room needs Large Purifier', () => {
  assert.strictEqual(getPurifierSuggestion(400), "Large Purifier + 2 Plants");
});

test('Asthma patient should not go out when AQI > 100', () => {
  assert.strictEqual(isSafeToGoOut(180, "asthma"), false);
  assert.strictEqual(isSafeToGoOut(80, "asthma"), true);
});
