# FSD-018-reusable-components
# FSD-018 – Reusable Frontend Components

## Project Title
Create Reusable Frontend Components and Page States

## Objective
To organise frontend code into reusable JavaScript functions and predictable UI states.

## Features
- Reusable service card component.
- Reusable alert messages.
- Loading indicator.
- Empty state message.
- Form success and error feedback.
- Search services by name, category and description.
- Category filtering.
- Sorting by name, price and rating.
- Clear all filters.
- Case-insensitive search.
- Safe text rendering using textContent.
- Responsive user interface.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- JSON
- GitHub Pages

## Project Structure

```text
FSD-018-reusable-components/
│
├── index.html
├── README.md
│
├── css/
│   └── styles.css
│
├── js/
│   └── app.js
│
└── data/
    └── services.json
```

## Reusable Functions
- showAlert() – Displays alert messages.
- setLoading() – Controls loading state.
- showEmptyState() – Displays empty state.
- createElement() – Creates reusable HTML elements.
- createServiceCard() – Creates service cards.
- loadCategories() – Loads category options.
- getFilteredServices() – Handles search, filtering and sorting.
- renderServices() – Displays filtered service cards.
- clearFilters() – Resets all filters.
- loadServices() – Fetches JSON service data.

## Testing
1. Checked all services without filters.
2. Tested individual category filters.
3. Tested uppercase and lowercase search.
4. Tested combined search and category filters.
5. Tested all sorting options.
6. Tested no-result empty state.
7. Tested clear filters functionality.
8. Tested loading and alert states.
9. Tested feedback form validation.
10. Used textContent for safe user text rendering.

## How to Run
1. Download or clone the repository.
2. Open the folder using VS Code.
3. Run using Live Server.
4. Open the website in a browser.

## Author
FSD-018 Student Project
