import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import CustomerList from "./components/CustomerList";
import CustomerForm from "./components/CustomerForm";
import CustomerView from "./components/CustomerView";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <header>
        <Link to="/customers">Nexa Bank | Customers</Link>
      </header>
      <main>
        <Routes>
          <Route path="/customers" element={<CustomerList />} />
          <Route path="/customers/new" element={<CustomerForm />} />
          <Route path="/customers/:id" element={<CustomerView />} />
          <Route
            path="/customers/:id/edit"
            element={<CustomerView editing />}
          />
          <Route path="*" element={<Navigate to="/customers" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
