# Flora Studio (Florist & Flower Shop) — Project Brief

## 1. Project Goal and Audience
- Questions to answer: Who will use the site? What should visitors be able to accomplish?
  - Flora Studio’s site is designed for local customers and first-time visitors who want to browse floral arrangements and place a custom order quickly.
  - Visitors should be able to:
    - Explore the “Floral Collections” and understand what each category represents.
    - Filter the catalog by category (All, Bouquets, Orchids, Terrariums).
    - Submit a “Custom Arrangement Order” using the form.
    - See confirmed custom orders in a live queue for the day.
    - Navigate to additional pages (About & Care, Services, Contact) using the header menu.

## 2. Pages and Content
- Questions to answer: Which pages or sections does the site need? What belongs in each one? How will visitors navigate between pages?
  - The site uses the following pages/sections:
    - `index.html`:
      - Hero section introducing Flora Studio.
      - Floral Collections section with category filter buttons and a dynamic catalog grid.
      - Custom Arrangement Order section containing:
        - A form for customer name, arrangement type, and optional ribbon/card note.
        - A live list of confirmed custom orders (queue for today).
      - About & Care content blocks (studio story + care guide highlights).
      - Contact preview section (address, hours, phone, email).
    - `pages/about.html`:
      - Expanded studio philosophy and plant care guide sections.
    - `pages/services.html`:
      - Service category explanations and a link back to the custom order area.
    - `pages/contact.html`:
      - Full contact page with address, hours, and contact details.
  - Navigation:
    - A consistent header menu appears on every page.
    - Header links move visitors between `index.html` and the `pages/*.html` files using correct relative URLs.

## 3. Design and Layout
- Questions to answer: In what order should content appear? How should the layout change on mobile? What will make the page readable and usable with a keyboard?
  - Content order on `index.html`:
    1. Hero
    2. Floral Collections (filter + catalog grid)
    3. Custom Arrangement Order (form + confirmed queue)
    4. About & Care sections
    5. Contact preview
  - Responsive layout expectations (including ~360px mobile):
    - The layout stacks vertically on small screens.
    - The Custom Order area becomes a single-column layout.
    - The catalog grid uses responsive wrapping so it does not create horizontal scrolling.
  - Keyboard usability and readability:
    - All interactive elements (buttons, inputs, selects) are reachable and operable with the keyboard.
    - Visible focus styling is provided using `:focus-visible` so users can clearly see which element is active.
    - Form controls use proper labels (`label for` + matching `id`) to support accessibility and usability.

## 4. Features and Behavior
- Questions to answer: What should happen when a visitor clicks a button or submits a form? What happens with blank input, a duplicate registration, or a full class?
  - Catalog filtering:
    - Clicking a category filter button updates the catalog grid immediately to show only the selected category.
  - Custom order form submission:
    - When the visitor submits the form:
      - If the daily custom order quota is full, the site shows an error message and the submit action is blocked (submit button becomes disabled).
      - If the customer name field is blank, the site shows an error message and does not add an order.
      - If a duplicate customer name exists (case-insensitive and trimmed), the site shows a warning message and does not add the order.
      - If the input is valid and quota is available, the order is added to the confirmed orders queue, the feedback message shows success, and the remaining quota decreases.
  - Page reload behavior:
    - The queue and quota reset after a page reload (state is not persisted).

## 5. Technical Requirements
- Questions to answer: Which technologies and files should the project use? Which existing code should be extended? Where will data be stored, and what happens when the page reloads?
  - Technologies:
    - HTML for structure (multiple pages: `index.html` and `pages/*.html`)
    - CSS for styling (single stylesheet: `assets/css/style.css`)
    - Plain JavaScript for behavior (single file: `assets/js/main.js`)
  - File separation:
    - Structure: `index.html` and `pages/about.html`, `pages/services.html`, `pages/contact.html`
    - Presentation: `assets/css/style.css`
    - Behavior: `assets/js/main.js`
  - Data storage:
    - Custom orders are stored in a JavaScript array inside `assets/js/main.js`.
    - The array is only in memory (no server/database, no localStorage persistence).
  - Reload behavior:
    - When the page reloads, the in-memory JavaScript array resets.
    - Quota and the confirmed orders queue return to the initial state.

## 6. Acceptance Criteria
- Questions to answer: What action will you take in the browser, and what result must you observe to mark each requirement as complete?
  - Form submission success:
    - Action: Submit the custom order form with a valid customer name.
    - Result: The customer appears in the confirmed orders list and the remaining quota decreases.
  - Empty input error:
    - Action: Submit the form with an empty customer name.
    - Result: An error message is displayed and no order is added.
  - Duplicate name warning:
    - Action: Submit two orders with the same customer name using different casing and/or extra spaces (e.g., " Ada Lovelace " and "ada lovelace").
    - Result: The second submission is blocked and a warning message is shown; the queue does not increase.
  - Quota exhaustion:
    - Action: Submit orders repeatedly until the quota reaches 0.
    - Result: Remaining quota becomes 0, submit button is disabled/locked, and further submissions show an error without adding new orders.
  - 360px mobile layout without horizontal scroll:
    - Action: Resize the browser viewport to ~360px width and scroll vertically.
    - Result: Content stacks correctly; there is no horizontal scrolling or layout breaking.
  - Page reload reset:
    - Action: After placing orders, reload the page.
    - Result: The confirmed orders queue becomes empty and quota returns to the original MAX value.
