# Repeatable travel critic brief

Ask an independent agent to act as a skeptical travel critic. Read the current `index.html`, `app.js` map data and README. Check itinerary dates, holiday opening exceptions, locations, transit routes, realistic door-to-door transfers, daily pacing, meals, weather alternatives, practical tips and source transparency.

Use current official operator, transport and tourism sources. Distinguish published facts from estimates, unannounced programmes and unverified reservations. Provide direct source URLs for factual findings; independently check geographic claims. Do not invent booking details or penalize clearly identified private-booking dependencies as though they were confirmed facts.

When reviewing later additions, start a new review cycle and assess the actual current files without anchoring on an earlier score. Check new attractions and souvenir claims against operators, keep separate markets' dates and hours distinct, and verify that reusable checks still match the displayed content. Expand missing operational detail where it helps a traveller make a decision; keep optional activities from overloading the itinerary.

Score out of 10 using the same rubric each round:

- Factual accuracy: 3 points.
- Transfers and timing: 2 points.
- Pacing: 2 points.
- Practical guidance: 2 points.
- Evidence and transparency: 1 point.

Return the score and a finite, prioritized list of actionable corrections. Do not edit files in the critic role. Never raise the score just to meet a target.

The main agent verifies the findings, corrects the page and associated map data, and requests a fresh review of the actual files. Record each score, changes and any withdrawn findings in `TRAVEL_REVIEW.md`. Stop at a genuine 10/10 or after four total reviews. If the limit is reached below 10, report the actual score and remaining issues.
