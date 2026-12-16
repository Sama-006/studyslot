# StudySlot

Turn your exam dates into a daily study plan, and move a missed session in a few taps.
React Native + Expo + TypeScript (expo-router). Runs on a phone (Expo Go) and in the browser.

## Run it

```bash
npm install          # once, takes a few minutes
npx expo start       # then scan the QR code with the Expo Go app, or press w for the browser
npm run typecheck    # checks the TypeScript
```

## Try both tasks

- **Task 1 (plan an exam):** Welcome, "Get started", "Add your first exam". Type a name, pick a date and topics, choose hours.
  To see the error state: pick 1 h a day. Tap the red banner to fix it.
- **Task 2 (reschedule):** Welcome, "I already have an account" (demo data), tab "Today", tap the yellow banner,
  Reschedule, pick a time, Confirm new time.

## Where things are

| Folder | What is in it |
|---|---|
| `src/app/` | One file per screen (the route is the file name) |
| `src/components/` | Button, Chip, Input, Banner, SessionCard, TimerRing, ... (the Figma components) |
| `src/constants/theme.ts` | Colours, fonts, sizes from the Figma styles |
| `src/store/planner.ts` | The plan maker (plain TypeScript) |
| `src/store/StudyContext.tsx` | All data, saved on the device |
| `src/store/seed.ts` | The demo account |

## Publish (GitHub Pages)

Push to the `main` branch of a GitHub repository. In the repository, open Settings, Pages, and set Source to **GitHub Actions**.
The file `.github/workflows/deploy.yml` builds the website and publishes it at `https://<your-user>.github.io/<repo-name>/`.
