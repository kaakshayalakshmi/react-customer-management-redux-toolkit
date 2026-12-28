# Implementation Specification
Redux Toolkit – Global State Management in React

## Objective

Share customer selection between React screens using Redux Toolkit.
Continue to use Axios and TanStack Query for API calls and customer records.

## Folder structure

```text
src/
  app/
    store.ts
  features/
    customers/
      customerSlice.ts
  components/
    CustomerList.tsx
    CustomerForm.tsx
    CustomerView.tsx
  services/
    api.ts
    customerService.ts
  hooks/
    useCustomers.ts
  types/
    customer.ts
  App.tsx
  App.css
  main.tsx
```

## Topics covered

| Topic | Simple meaning |
| --- | --- |
| Redux | Shares state across components. |
| Redux Toolkit | Makes Redux easier to write. |
| Store | Holds shared state. |
| Slice | Groups related state and logic. |
| Action | Describes a change to the state. |
| Reducer | Updates the state for an action. |
| useSelector | Reads data from the store. |
| useDispatch | Sends an action to the store. |
| Provider | Makes the store available to React. |
| Global state | Allows screens to use the same data. |

## How the project works

1. Click View. Redux saves the selected customer ID.
2. CustomerView reads the ID using useSelector. TanStack Query loads the details.
3. Add or edit a customer. Axios sends a POST or PUT request.
4. After a successful save, Redux updates the selected ID and last action. TanStack Query refreshes the data.
5. Confirm Delete. Axios sends DELETE and Redux clears the selection if that customer was selected.

Redux stores only the ID and last action. TanStack Query manages the actual customer records.
Form validation checks required fields, PAN, mobile number, email and age.
The service checks for duplicate PAN before saving.

## Local setup

Run npm install, then npm run server and npm run dev in separate terminals.
Open the local Vite URL. No real database or deployment is needed.
