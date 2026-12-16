# StudySlot: project brief

**App:** StudySlot. Turn your exam dates into a daily study plan, and move a missed session in a few taps.

**User:** a university student with three exams in two weeks, who studies in short blocks between lectures and in the evening.
Frustration: does not know where to start, and one missed day makes the whole plan feel ruined.

**Problem:** paper planners and calendars do not adapt. When one day is missed, the plan stops matching reality, and many students give up.

## The two tasks

1. **Plan an exam.** "As a student, I want to turn an exam date into daily study sessions so that I cover everything in time."
   Welcome, Home, Add exam, Study time, Planning, Plan ready.
2. **Reschedule a missed session.** "As a student, I want to reschedule a missed session so that I don't fall behind."
   Today, Missed session, Pick new time, Moved. (Session is the study timer.)

## Screens and routes (13 Figma screens)

| Figma screen | Route file | What it does |
|---|---|---|
| 00 Welcome | `src/app/index.tsx` | Get started (empty app) or "I already have an account" (demo data) |
| 01 Home / 01 Home · empty | `src/app/(tabs)/home.tsx` | Next session hero card, 3 quick actions, exams. Empty state when there are no exams |
| 02 Add exam | `src/app/add-exam.tsx` | Type the exam name, pick a date and topics. Next stays disabled until all three are set |
| 03 Study time / · error | `src/app/study-time.tsx` | Hours per day and confidence per topic. Error banner when the plan cannot fit |
| 04 Planning… | `src/app/planning.tsx` | Loading state, moves on by itself after 1.4 s |
| 05 Plan ready | `src/app/plan-ready.tsx` | Success: what was planned, "See today's sessions", "Back to Home" |
| 06 Today | `src/app/(tabs)/today.tsx` | Progress, Next up, Later today, Done, missed-session banner |
| 07 Session | `src/app/session/[id].tsx` | Real countdown, tap the ring to pause, Done, End early |
| 08 Missed session | `src/app/missed/[id].tsx` | Calm message, Reschedule or Skip |
| 09 Pick new time | `src/app/reschedule/[id].tsx` | Day strip and time chips, preview banner, Confirm new time |
| 10 Moved | `src/app/moved.tsx` | Success: what moved, "Back to Home", "Back to Today" |

Tabs: Home and Today (floating bar). Back arrow on every inner screen.

## Brand (Figma theme: Sunrise)

Font: **Nunito** Regular / SemiBold / Bold.

| Token | Hex | Use |
|---|---|---|
| primary | #B93A09 | Buttons, links, active states |
| primarySoft | #FFE7D6 | Selected tints, tracks |
| primaryPressed | #8F2F08 | Pressed buttons |
| ink | #2B1B12 | Main text |
| muted | #7A5C4A | Secondary text |
| sun | #F5B301 | Highlights, the booked dot |
| success / error | #276A2B / #B42318 | Done / errors only |
| background / surface | #FFF8F1 / #FFFFFF | Screen / cards |
| line / disabled / disabledText | #F0DFD0 / #E8D5C7 / #B79F90 | Borders, disabled |
| sunSoft / successSoft / errorSoft | #FFF0C2 / #E4F3E3 / #FDE7E4 | Banner backgrounds |

Text styles: Display 44 Bold, Title 24 Bold, Heading 17 SemiBold, Card title 16 SemiBold, Body 15 Regular, Small 14 Regular, Button 16 SemiBold, Chip 14 SemiBold, Label 12 SemiBold.
Radius: card 20, session card 18, button 14, input 12, hero 24, chips fully round. Spacing 4 / 8 / 12 / 16 / 24 / 32. Phone width 390.

## States

Loading (Planning…), success (Plan ready, Moved), error (Study time: the plan does not fit), empty (Home with no exams).

## Rules

- Every tap target at least 44 px. Text contrast at least 4.5 : 1. Colour is never the only signal (icon and words too).
- Every screen has a way back or home. Both tasks end on a screen that says what happened, with a Home button.
- No features that are not in this brief. No login, no server: data is saved on the device.
