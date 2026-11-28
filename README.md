# SaafHawa - Urban Air Quality Assistant

## Problem Statement
In cities like Delhi-NCR, Varanasi, Lucknow and Kanpur, smog causes serious breathing, asthma and allergy problems. People do not know when it is safe to go outside, what precautions to take for children / elderly people, and how to keep indoor air clean.

## Solution
SaafHawa is a single-page web app that:
- Shows City-wise Live AQI (Delhi, Mumbai, Varanasi, Lucknow, Kanpur etc.)
- Gives a Family Protection Plan based on AQI (Kids, Elderly, Asthma, Pregnant)
- Gives a Daily Routine Planner - when to walk, when to wear a mask, when to close windows
- Provides Kitchen Smog, Indoor Plant and Purifier Calculator
- Answers questions through a Hinglish AI Chat Assistant

## Features
- AQI Checker with color-coded categories (Good to Severe)
- Family Selector
- Smog Calculator (Room size -> Purifier suggestion)
- Print / Save Routine
- Accessible: keyboard navigation, aria-labels, high contrast
- No backend needed, 100% frontend, works offline with demo data

## Tech Stack
- HTML5, CSS3, Vanilla JavaScript
- No framework, No build step
- Google Fonts (Outfit + Plus Jakarta Sans)

## How to Run
1. Download or clone the repo
2. Open `index.html` in your browser
3. Select City, Select Family, Ask in Chat

## Testing
Tests for AQI logic are in `tests/app.test.js`.
Open `index.html` and check the browser console to run tests.
Test coverage: AQI category, Family advice, Purifier calculation.

## Future Scope
- Real CPCB / OpenAQ API integration
- Location-based AQI via Geolocation
- PWA + Hindi language toggle

## Team
Priyanka Yadav - SaafHawa
Hack2Skill - Challenge 6
