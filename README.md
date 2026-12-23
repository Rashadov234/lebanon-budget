# Lebanon's budget, charted

Lebanon's state budget from 2017 to 2026 in four interactive charts and one full table.
Built with React and Vite. There is no backend: the data is bundled with the app.

## Run it

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Starts the site and reloads as you edit   |
| `npm run build`   | Creates the production site in `dist/`    |
| `npm run preview` | Opens the production build on your machine |

## Put it on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New > Project** and import the repository.
3. Vercel detects Vite by itself. Keep the default settings and click **Deploy**.

Or, from this folder: `npx vercel`.

## Folder structure

```
src/
  main.jsx            Starts the main page
  App.jsx             The order of the sections on the main page
  share-change.jsx    Starts the sub page at /share-change/ (HTML in share-change/index.html)
  biggest-lines.jsx   Starts the sub page at /biggest-lines/ (HTML in biggest-lines/index.html)
  every-line.jsx      Starts the sub page at /every-line/ (HTML in every-line/index.html)
  pages/              Layouts of the sub pages
  data/               The budget data (see below)
  lib/
    constants.js      Years, exchange rates, budget levels
    budget.js         Prepares the data: lines, tree, totals, spending types
    format.js         Turns numbers into text: $1.23B, 27%
  hooks/              Reusable behaviour (delayed search, media queries)
  components/         Small parts shared by several sections
  styles/global.css   Colours, base elements, shared classes
  sections/           One folder per section, with its own CSS
    Hero/             Title and shortcut cards
    BudgetSize/       How big is the budget?
    ShareChange/      Whose share grew, and whose shrank? (own page, linked from the hero)
    BalanceScale/     What does it buy?
    BiggestLines/     Which single lines are the biggest? (own page, linked from the hero)
    BudgetTable/      Every line, every year (own page, linked from the hero)
    Footer/           Source and notes
```

Every section keeps its own state, so changing one chart never affects another.

## The data

Source: [Gherbal Initiative, The State Budget](https://elgherbal.org/en/state-budget).

To keep the files small, names are stored once and lines refer to them by position:

- `names.json`: `[englishName, arabicName]`
- `lines.json`: 6 name positions, then 8 amounts
  - the names are, in order: administration, chapter, position, item, paragraph, detail
  - the amounts are in **thousands of LBP** for 2017, 2018, 2019, 2020, 2022, 2024, 2025, 2026

`src/lib/budget.js` is the only file that reads this format. The rest of the app uses the
objects it creates.

### Adding a year

1. Add the year's amount to the end of every row in `lines.json`.
2. In `src/lib/constants.js`, add the year to `YEARS` and its rate to `LBP_PER_USD`.
3. In `BudgetSize.css` and `BalanceScale.css`, raise the column counts in
   `grid-template-columns` by one.
4. Update the texts that mention years or the number of budgets: `index.html`, `Hero.jsx`,
   `BudgetSize.jsx`, `BudgetTable.jsx` and `Footer.jsx`.
