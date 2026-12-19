# CNAPP Dashboard

A JSON-driven dashboard built with React, Redux Toolkit and Vite.

## Run locally

1. Install Node.js 22.12 or newer (check with `node -v`).
2. Unzip the project (or clone the repository) and open a terminal in the `cnapp-dashboard` folder.
3. `npm install`
4. `npm run dev`
5. Open the URL shown in the terminal (usually http://localhost:5173).

Other commands: `npm test` (reducer tests), `npm run build`, `npm run preview`.

## Features

| Requirement | Where |
| --- | --- |
| Categories and widgets defined in JSON | `src/data/dashboard.json` |
| Add a widget with name and text | "+ Add Widget" on a category, fill the form, press Confirm |
| Remove a widget | Click ✕ on the card, or use "Add Widget +" at the top, untick and press Confirm |
| Search widgets | Top search bar (dashboard) and the "Add Widget +" panel (list of all widgets) |
| State management | Redux Toolkit, `src/store/` |
| Persistence | `localStorage`, survives reload |

## Structure

    src/
      data/dashboard.json     initial categories and widgets
      store/                  Redux store, slice, tests
      components/             widget card, charts, add-widget panel
      App.jsx                 page layout and search

## Design notes

- Removing a widget only hides it (`visible: false`), so it can be ticked again later.
- Changes in the panel apply on Confirm; Cancel discards them.
- The reset button restores the default JSON and deletes added widgets.
- The time range selector and three-dot button are visual only, as the data is static.
- A category with no widgets (Ticket) is hidden until one is created from the panel.
- The Cloud Accounts total is set to 2 in the JSON to match the mockup.
- Charts use CSS and SVG, with no chart library.
- To change the starting data, edit the JSON, then press reset (saved data takes priority).
