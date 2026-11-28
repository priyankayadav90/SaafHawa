# SaafHawa - Urban Air Quality Assistant

## Problem Statement
Delhi-NCR, Varanasi jaise shehro me smog ke kaaran logon ko saans, asthma, allergy ki problem hoti hai. Logon ko pata nahi hota kab bahar jana safe hai, bachon / buzurgon ke liye kya karna hai, aur ghar ka hawa kaise saaf rakhe.

## Solution
SaafHawa ek single-page web app hai jo:
- City-wise Live AQI dikhata hai (Delhi, Mumbai, Varanasi, Lucknow, Kanpur etc.)
- AQI ke hisaab se Family Protection Plan deta hai (Kids, Elderly, Asthma, Pregnant)
- Daily Routine Planner deta hai - kab walk, kab mask, kab window band
- Kitchen Smog, Indoor Plant, Purifier Calculator deta hai
- Hinglish AI Chat Assistant se sawaal-jawaab karta hai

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
1. Repo download karo ya clone karo
2. `index.html` ko browser me kholo
3. City select karo, Family select karo, Chat me pucho

## Testing
`tests/app.test.js` me AQI logic ke tests hai.
Browser console me khol ke test chala sakte ho.
Test coverage: AQI category, Family advice, Purifier calculation.

## Future Scope
- Real CPCB / OpenAQ API integration
- Location-based AQI via Geolocation
- PWA + Hindi language toggle

## Team
Priyanka Yadav - SaafHawa
Hack2Skill - Challenge 6
