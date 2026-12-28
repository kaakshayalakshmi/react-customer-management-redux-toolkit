# Redux Toolkit in Customer Management

Implementation specification  •  24 December assignment  •  React and TypeScript

## What the user can do

A user can search the directory, open a customer, edit their details and return to the same highlighted record. The directory also shows the last successful change. The existing Ant Design forms and Axios services support these steps.

## Where the data lives

- **Redux Toolkit**  
  Stores selectedId and lastChange. Both start as null. A change contains only the customer ID and the action taken.

- **TanStack Query**  
  Caches the list and customer details. It tracks loading and errors and refreshes the list after a successful write.

- **Axios and JSON Server**  
  Axios sends HTTP requests to localhost on port 3001. JSON Server saves fictional records in db.json.

- **React and Ant Design**  
  Keep search text, the status filter and unfinished form fields local to the screen.

## Project structure

- **app/store.ts**  
  configureStore registers the customers reducer.

- **features/customers/customerSlice.ts**  
  createSlice defines initial state, actions and reducers.

- **components/**  
  CustomerList, CustomerView and CustomerForm render the three screens.

- **hooks/useCustomers.ts**  
  Runs queries and mutations and dispatches Redux actions after successful writes.

- **services/**  
  api.ts configures Axios. customerService.ts handles requests and duplicate PAN checks.

- **main.tsx and App.tsx**  
  Provider connects React to Redux. App defines routes and the theme.

- **types/customer.ts**  
  Defines field types and formats customer IDs.

## Selection and customer changes

## How the list and details stay connected

For example, the user selects View for C1001. CustomerList calls useDispatch to send selectCustomer(1). The reducer sets selectedId to 1. Both screens read the shared state with useSelector. The row is highlighted and CustomerView requests the record for ID 1.

Opening /customers/1 directly restores the ID from the URL. Closing the dialog keeps the row selected. Reloading the directory resets the temporary Redux state. Saved records remain available through the API.

## Requests and state updates

- **View • GET /customers/:id**  
  Load details for the selected ID. The directory uses GET /customers for its list.

- **Add • POST /customers**  
  addCustomer selects the ID returned by the server and records “added”. The list refreshes.

- **Edit • PUT /customers/:id**  
  updateCustomer selects the saved ID and records “updated”. The query cache receives the updated details.

- **Delete • DELETE /customers/:id**  
  removeCustomer records “removed” and clears the selection only if the IDs match. The cached detail is removed.

## Validation and failed requests

The form checks required fields, contact details, PAN format and a minimum age of 18. Before saving, the service checks whether another customer uses the PAN. A failed write shows an error and leaves the last successful change intact.

## Verification

- **TypeScript and Vite**  
  The production build completed successfully.

- **Details and reload**  
  The selected row and details dialog appeared after reloading the customer URL.

- **Add, edit and delete**  
  The new row was selected. The edited name appeared in details. Deleting the selected record cleared the highlight.

- **Form and search**  
  Empty fields and a duplicate PAN produced errors. Name search worked at a 375 px viewport width.

