import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import type { RootState } from "../app/store";
import { selectCustomer } from "../features/customers/customerSlice";
import { useCustomers, useDeleteCustomer } from "../hooks/useCustomers";
import { formatCustomerId } from "../types/customer";

export default function CustomerList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedId, lastChange } = useSelector(
    (state: RootState) => state.customers,
  );
  const customers = useCustomers();
  const remove = useDeleteCustomer();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filtered = (customers.data || []).filter((customer) => {
    const text =
      customer.name + " " + customer.pan + " " + formatCustomerId(customer.id);
    return (
      text.toLowerCase().includes(search.toLowerCase().trim()) &&
      (status === "All" || customer.status === status)
    );
  });

  function openCustomer(id: number, edit = false) {
    dispatch(selectCustomer(id));
    navigate("/customers/" + id + (edit ? "/edit" : ""));
  }

  async function handleDelete(id: number) {
    if (window.confirm("Delete this customer?")) {
      remove.mutate(id);
    }
  }

  return (
    <section>
      <div className="toolbar">
        <h1>Customer directory</h1>
        <Link className="button" to="/customers/new">
          Add customer
        </Link>
      </div>
      <div className="toolbar">
        <input
          aria-label="Search customers"
          placeholder="Search name, ID or PAN"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          aria-label="Filter by status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option>All</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
        <button onClick={() => customers.refetch()}>Refresh</button>
      </div>
      {lastChange && (
        <p role="status">
          {formatCustomerId(lastChange.id)} {lastChange.action}
        </p>
      )}
      {customers.isLoading && <p>Loading customers...</p>}
      {customers.error && <p role="alert">{customers.error.message}</p>}
      {remove.error && <p role="alert">{remove.error.message}</p>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>PAN</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((customer) => (
              <tr
                key={customer.id}
                className={customer.id === selectedId ? "selected" : ""}
              >
                <td>
                  {customer.name}
                  <small>
                    {formatCustomerId(customer.id)}
                    {customer.id === selectedId && " • Selected"}
                  </small>
                </td>
                <td>{customer.pan}</td>
                <td>{customer.status}</td>
                <td className="actions">
                  <button onClick={() => openCustomer(customer.id)}>
                    View
                  </button>
                  <button onClick={() => openCustomer(customer.id, true)}>
                    Edit
                  </button>
                  <button
                    className="danger"
                    disabled={remove.isPending}
                    onClick={() => handleDelete(customer.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!customers.isLoading && !customers.error && filtered.length === 0 && (
        <p>No customers found.</p>
      )}
    </section>
  );
}
