# **App Name**: Coopantex Mundial Bracket

## Core Features:

- Team Setup: Initial screen to input the names of the 32 participating teams, with input validation to ensure no empty fields are submitted. Numbers beside the fields count from 1 to 32.
- Bracket Display: Dynamic display of the tournament bracket, showing all rounds from the Round of 32 to the Final, with clear visual connectors between matches.
- Result Input: Input fields for entering the scores of each match, with validation to prevent negative scores. Upon valid input, the winning team advances automatically to the next round. Draws trigger a modal or similar to input shoot-out data.
- Automatic Advancement: Automatically advance teams to the next round upon confirmation of match results.  The advancing team appears in the next stage bracket position.
- Data Persistence: Use localStorage to persist all tournament data, including team names, match results, and the current state of the bracket. Data is loaded automatically on page refresh.
- Visual Highlighting: Visually highlight winning teams, the current match, and completed matches. The champion is displayed with a special visual design (e.g., trophy icon).
- Tournament Reset: A 'Restart Tournament' button that clears all stored data and resets the application to the initial team setup screen.

## Style Guidelines:

- Primary color: Deep red (#E30613) for a strong, corporate feel.
- Background color: Off-white (#FAFAFA) to ensure a bright and clean interface.
- Accent color: Dark red (#B8000B) to highlight interactive elements.
- Body and headline font: 'PT Sans' (sans-serif) for a readable and modern look. 
- Use trophy icons to represent the champion and other visual cues related to the tournament progression.
- A bracket-style layout with clear lines connecting each match, ensuring an easy-to-follow tournament structure. The layout should adapt to different screen sizes, using horizontal scrolling on mobile devices.
- Subtle animations on user interactions, such as confirming results or advancing teams.