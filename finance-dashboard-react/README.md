# Finance Dashboard UI

A responsive finance dashboard built as a frontend-only assignment using React, Vite, Zustand, and Recharts. The app focuses on clear financial summaries, transaction exploration, spending insights, and a simple frontend role-based experience.

## Overview

This project simulates a finance dashboard where users can:

- View a financial summary with balance, income, expenses, and savings rate
- Explore a transaction list with search, filtering, and sorting
- Understand spending patterns through time-based and category-based visualizations
- Switch between `Viewer` and `Admin` roles to demonstrate frontend-only role behavior
- Add or edit transactions through a modal form
- Persist dashboard data and UI preferences with localStorage

The application uses mock data only and does not require a backend.

## Tech Stack

- React
- Vite
- Zustand for state management
- Recharts for charts
- Lucide React
- CSS for the UI styling layer

## Key Features

### 1. Dashboard Overview

- Summary cards for:
  - Total Balance
  - Income
  - Expenses
  - Savings Rate
- Quick snapshot section in the sidebar
- Role status and quick notes panel

### 2. Charts

- Balance trend chart for recent months
- Spending breakdown by category
- Responsive chart panels styled to match the dashboard layout

### 3. Transactions Section

- Transaction table with:
  - Date
  - Title
  - Category
  - Type
  - Amount
- Search support
- Type filter
- Category filter
- Sorting controls
- Empty state handling when nothing matches the filters

### 4. Role-Based UI

- `Viewer` role:
  - Read-only access
  - Can inspect data and insights
- `Admin` role:
  - Can add/edit transactions
  - Can delete transactions
- Role switching is simulated on the frontend for demonstration purposes

### 5. Add Transaction Modal

- Modal form includes:
  - Title
  - Date
  - Category
  - Type
  - Amount
  - Note
- Basic client-side validation
- Background blur effect while modal is open

### 6. Insights Section

- Highest spending category
- Monthly comparison
- Cash efficiency insight

### 7. State Management

The Zustand store manages:

- Transactions
- Selected role
- Filters and search
- Modal UI state
- Theme preference

## Persistence

The app stores frontend state in `localStorage`, including:

- Transactions
- Selected role
- Filters
- Theme preference

This helps the dashboard retain changes between refreshes.

## Project Structure

```text
src/
  data/
    mockData.js
  store/
    useStore.js
  App.jsx
  main.jsx
  index.css
```

Note:
The current implementation is consolidated mainly in `App.jsx` for accurate visual parity with the original dashboard design, while state and mock data remain separated in `store/` and `data/`.

## How To Run

1. Open a terminal in the project folder.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL shown by Vite in your browser.

## Build Check

To create a production build:

```bash
npm run build
```

## Assumptions

- The dashboard uses mock data only, as allowed by the assignment brief.
- Role-based behavior is simulated on the frontend and is not backed by authentication.
- Currency is displayed in INR.
- The focus of the project is UI/UX, frontend state handling, and structured component behavior.

## What This Submission Demonstrates

- Frontend layout design and responsive thinking
- Clean UI hierarchy for dashboards
- State handling with Zustand
- Data-driven rendering for charts and insights
- Handling of empty states and role-based UI restrictions
- Persistence with localStorage

## Possible Future Improvements

- Export transactions as CSV or JSON
- Add inline editing in the transaction table
- Improve accessibility with focus trapping and keyboard shortcuts in the modal
- Add animated transitions for charts and panel updates
- Connect to a mock API layer for asynchronous data loading
