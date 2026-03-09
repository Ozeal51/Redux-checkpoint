# Redux ToDo Application

A simple and intuitive ToDo application built with React and Redux Toolkit. This project demonstrates global state management, component modularity, and basic CRUD operations (Create, Read, Update, and filtering).

## Features

- **Add Tasks**: Quickly add new tasks to your list.
- **Toggle Status**: Mark tasks as completed or pending with a single click.
- **Edit Tasks**: Update the description of any existing task.
- **Filter Tasks**: View all tasks, only completed tasks, or only pending tasks.
- **Responsive Design**: Styled with a clean, modern UI that works on various screen sizes.

## Project Structure

```text
src/
├── components/         # React components
│   ├── AddTask.jsx     # Component for adding new tasks
│   ├── ListTask.jsx    # Component for displaying and filtering the list
│   └── Task.jsx        # Component for individual task items
├── redux/              # Redux state management
│   ├── store.js        # Redux store configuration
│   └── taskSlice.js    # Task slice with actions and reducers
├── App.jsx             # Root component
├── App.css             # Application styling
└── main.jsx            # Entry point with Redux Provider
```

## Technologies Used

- **React**: Frontend library for building user interfaces.
- **Redux Toolkit**: The official, opinionated, batteries-included toolset for efficient Redux development.
- **React-Redux**: Official React bindings for Redux.
- **Vite**: Next-generation frontend tooling for fast development.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd reduxcp
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the URL provided by Vite (usually `http://localhost:5173`).

## State Management Details

The application uses **Redux Toolkit**'s `createSlice` to manage the state of tasks.

- **Initial State**: Includes a sample set of tasks and a default filter of 'all'.
- **Reducers**:
  - `addTask`: Appends a new task object to the state.
  - `toggleTask`: Finds a task by ID and flips its `isDone` status.
  - `editTask`: Updates the `description` of a task found by ID.
  - `setFilter`: Updates the global filter state.

The store is provided to the entire application using the `<Provider>` component in `main.jsx`.
