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
index.html            The only HTML file. Every page is drawn inside it by React Router
vercel.json           Sends every address to index.html, so /en/what-it-buys/ etc. load on Vercel
src/
  main.jsx            Starts the app
  App.jsx             The pages and their addresses
  pages/
    HomePage.jsx      The main page: hero, budget size chart and the budget tree
    SubPage.jsx       Layout of every other page: top bar, breadcrumb bar (back button + path), section
    NotFoundPage.jsx  Shown for any unknown address
  data/               All data and all text, as JSON (see below)
    i18n/             The site's text, one file per language: en.json, ar.json
  lib/
    constants.js      Years, exchange rates, budget levels, source (from dataset.json)
    budget.js         Prepares the data: lines, tree, totals, spending types
    format.js         Turns numbers into text: $1.23B, 27%
    i18n.js           Languages: translations (with plural forms) and number formatting
    templateValues.js Values for {placeholders} in the texts
  hooks/              Reusable behaviour (page title, delayed search, media queries)
  components/         Small parts shared by several sections
  styles/global.css   Colours, base elements, shared classes
  sections/           One folder per section, with its own CSS
    Hero/             Title and the cards that open the other pages
    BudgetSize/       How big is the budget? (main page)
    BalanceScale/     What does it buy? (/what-it-buys/)
    ShareChange/      Whose share grew, and whose shrank? (/share-change/)
    BiggestLines/     Which single lines are the biggest? (/biggest-lines/)
    BudgetTable/      Every line, every year (main page)
```

### Pages and languages

Every address starts with its language: `/en/what-it-buys/`, `/ar/what-it-buys/`. `/` and old
addresses without a language move to English. The switch in the navy bar opens the same page
in the other language. Arabic pages run right to left; year sequences and chart tracks stay
left to right, oldest year first (the `ltr` class).

Each page's address is in `site.json` → `pages`; its tab title and description are in each
language's file → `pages`. To add a page, add both, then add its section to `SUB_PAGES` in
`src/App.jsx`. Link with React Router's `<Link to={path('/my-page/')}>`, where `path` comes
from `useI18n()`, so the link keeps the language and the site doesn't reload.

Components get the language with `useI18n()` (`src/components/I18nProvider.jsx`):
`t('section.key', values)` for text, `f` for numbers and money, `name(names)` for a budget
name in the page's language. An entry with plural forms (`one`, `other`, and in Arabic also
`zero`, `two`, `few`, `many`) is picked by `values.count`.

`index.html` carries the English home page's title and description, for link previews that
don't run JavaScript. Other pages set theirs in the browser (`src/hooks/usePageMeta.js`), so a
shared link to a sub page previews with the English home page's text.

Every section keeps its own state, so changing one chart never affects another.

## The data

Source: [Gherbal Initiative, The State Budget](https://elgherbal.org/en/state-budget).

All data lives in `src/data/` as JSON. The code reads it and keeps only layout and
animation settings (sizes, speeds, how many rows to show).

| File           | What it holds |
| -------------- | ------------- |
| `lines.json`   | Every budget line: name positions, then one amount per year |
| `names.json`   | Every name once, as `[englishName, arabicName]` |
| `dataset.json` | Facts about the data: source, years, official dollar rates, the budget levels, the unit of the amounts |
| `site.json`    | Site settings: the languages, each page's address, the hero cards' pages and colours, the scale's first comparison, how many lines "biggest lines" ranks |
| `i18n/en.json`, `i18n/ar.json` | All the site's text in each language, including how numbers and money are written |

To keep `lines.json` small, names are stored once and lines refer to them by position:

- each row is one name position per level in `dataset.json` → `levels`
  (administration, chapter, position, item, paragraph, detail), then one amount per year in
  `dataset.json` → `years`
- amounts are in units of `amountUnitLbp` LBP (1000, so **thousands of LBP**)

Texts that mention the years, the number of budgets, the line count or the dollar rates are
built from these files. Texts in the language files can use
`{firstYear}`, `{latestYear}`, `{budgetCount}`, `{lineCount}` and `{biggestLineCount}`.

`src/lib/constants.js` and `src/lib/budget.js` are the only files that read the data files'
format. The rest of the app uses what they export.

### Adding a year

1. Add the year's amount to the end of every row in `lines.json`.
2. In `dataset.json`, add `{ "year": ..., "lbpPerUsd": ... }` to the end of `years`.
3. In `BudgetSize.css` and `BalanceScale.css`, raise the column counts in
   `grid-template-columns` by one.

The number of budgets, the dollar rates and the page descriptions update by themselves.
