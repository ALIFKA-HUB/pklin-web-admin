# PKLin Web Admin

Web Admin Dashboard for school administrators to manage students, teachers, companies (industri), and view school-wide attendance recaps.

## Tech Stack & Design
- **Mazer Template** (base structure)
- **HTML / CSS / Vanilla JavaScript**
- **Theme Color**: PKLin custom color overrides (Ink Navy, Signal Amber, Verified Teal)
- **API integration**: Communicates with the `pklin-backend-api` REST endpoints.

## Folder Structure
- `index.html`: Entry point page
- `assets/`: Static resources
  - `css/`: Theme colors & Mazer override stylesheets (e.g. `pklin-theme-override.css`)
  - `js/`: Frontend application scripts (auth verification, API integration)
  - `images/`: Icons, logos, and UI assets

## Planned Implementation (Phase 5)
1. **Theme Slicing**: Import Mazer dependencies and override primary colors to match the design system.
2. **Admin Auth**: Integrate with `/admin/login` API to get session JWT.
3. **Data Management pages**: Build CRUD forms for Student, Teacher, and Industri directories.
4. **Placement plotting page**: Interface to map students to placement industries and guru pembimbing.
5. **Recap table**: Dynamic data grid using Hoppscotch/API results to render attendance metrics with digital-stamp badges.
