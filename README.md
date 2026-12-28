# Customer management with Redux Toolkit

This project extends the [TanStack Query customer directory](https://github.com/kaakshayalakshmi/react-customer-management-tanstack-query). Select a customer, open details and edit a name. The directory highlights the same customer when you return.

[Read the implementation specification](Implementation.md) · [Download the Word document](https://raw.githubusercontent.com/kaakshayalakshmi/react-customer-management-redux-toolkit/41a0b14f13cccd2566bc44438fa5d4d6749218c2/Redux_Implementation_Specification.docx)

## Run on your computer

Use Node.js 22.12 or newer. Open two terminals in the project folder.

1. Run `npm ci`, then `npm run server` in the first terminal. Leave JSON Server running on port 3001.
2. Run `npm run dev` in the second terminal. Open the URL printed by Vite, normally http://localhost:5173/customers.
3. Run `npm run build` to check TypeScript and build the app.

Use fictional records only. The local demo saves data in db.json and has no authentication.

## Follow one click

1. **View** sends selectCustomer(id) using useDispatch. The reducer changes selectedId.
2. CustomerList and CustomerView use useSelector to read the same Redux state. The list marks the selected row and the dialog uses its ID to load details.
3. **Edit customer** opens the form. On save, Axios checks the PAN and sends a PUT request.
4. After success, TanStack Query updates the cached detail and refreshes the list. Redux records the ID and the word “updated” for the last-change message.

## Where to look

| Path under src | Purpose |
| --- | --- |
| main.tsx | Provider shares the Redux store. QueryClientProvider shares the query cache. |
| app/store.ts | configureStore registers the customer reducer and defines RootState. |
| features/customers/customerSlice.ts | createSlice defines initial state, reducers and actions. |
| components/ | CustomerList, CustomerView and CustomerForm display the directory, details and form. |
| hooks/useCustomers.ts | Queries load data. Mutations dispatch addCustomer, updateCustomer or removeCustomer after a successful write. |
| services/ | api.ts configures Axios. customerService.ts sends requests. |
| types/customer.ts | Defines the customer fields and formats IDs. |
| App.tsx | Defines routes and the Ant Design theme. |

## Check the behaviour

- Add a valid customer with a unique PAN. The new row should be selected and marked as added in the last-change message.
- Open details, refresh the page and close the dialog. The URL restores the selection.
- Edit the name, save and reopen details. Check both names match.
- Delete another row. The selection stays. Delete the selected row and the highlight disappears.
- Try an empty form or duplicate PAN. No customer should be added.
- Refresh the directory. Redux starts empty again. Saved records remain in JSON Server.
