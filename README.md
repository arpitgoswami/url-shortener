# Airdrop Radar

A simple, live list of crypto airdrops you can still join: testnets, point programs, claims and bounties.

Every entry shows the network, the effort, the cost, the deadline and a link to the project's own page.

## Live site

Published with GitHub Pages: https://arpitgoswami.github.io/airdrop-radar/

## Screenshots

Desktop (1360px):

<img width="1280" height="1280" alt="image" src="https://github.com/user-attachments/assets/b84e2a6a-9eb3-4e83-b853-9864d85533c8" />

## Features

- Live data from the free, open web3-discover feed (CC0, no API key).
- Search by project, token or chain.
- Filter by risk level: verified, unverified, caution.
- Sort by deadline, name or effort.
- Hide ended campaigns.
- Stats: live campaigns, free to join, ending in 7 days, chains covered.
- Safety tips before you connect a wallet.
- Responsive, dark UI inspired by kitani.ai.
- Icons by FontAwesome, hero image from Pexels.

## Tech

- Plain HTML, CSS and JavaScript. No build step.
- Data: `https://raw.githubusercontent.com/SolvoHQ/web3-discover-data/main/airdrops.json`
- Hosted on GitHub Pages.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Notes

- Dates and terms change without notice. Treat each card as a lead, not a promise.
- A reward is never guaranteed. Nothing here is financial advice.
- Risk labels come from the feed.

## License

MIT
