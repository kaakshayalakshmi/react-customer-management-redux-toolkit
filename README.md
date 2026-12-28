# React Customer Management – Redux Toolkit

A simple React and TypeScript project for adding, viewing, editing,
searching and deleting customers.

## Run locally

1. Run `npm install`.
2. Run `npm run server` in one terminal.
3. Run `npm run dev` in another terminal.
4. Open the localhost URL shown in the terminal.

Run `npm run build` to check the project.

## Main idea

- Redux Toolkit shares the selected customer ID and last action.
- TanStack Query loads and updates customer data.
- Axios sends API requests to JSON Server.
- JSON Server saves sample records in db.json.

Read [Implementation.md](Implementation.md) for the assignment details.

## Basic project files

- package.json – dependencies and commands.
- vite.config.ts – React setup for Vite.
- tsconfig.json – TypeScript settings.
- index.html – starting HTML file.
- .gitignore – files Git should skip.

npm creates package-lock.json automatically during installation.
It records exact dependency versions and is excluded from this beginner demo.
