import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import type { RootState } from "../app/store";
import { selectCustomer } from "../features/customers/customerSlice";
import { useCustomer } from "../hooks/useCustomers";
import { formatCustomerId } from "../types/customer";
import CustomerForm from "./CustomerForm";

export default function CustomerView({
  editing = false,
}: {
  editing?: boolean;
}) {
  const { id } = useParams();
  const dispatch = useDispatch();
  const selectedId = useSelector(
    (state: RootState) => state.customers.selectedId,
  );
  const routeId = Number(id);
  const validId = Number.isInteger(routeId) && routeId > 0;

  // Restore the Redux selection when the screen is refreshed.
  useEffect(() => {
    dispatch(selectCustomer(validId ? routeId : null));
  }, [dispatch, routeId, validId]);

  const result = useCustomer(selectedId === routeId ? routeId : 0);
  if (!validId)
    return (
      <p>
        Invalid customer ID. <Link to="/customers">Back</Link>
      </p>
    );
  if (selectedId !== routeId || result.isLoading)
    return <p>Loading customer...</p>;
  if (!result.data)
    return (
      <p>
        {result.error?.message || "Customer not found."}{" "}
        <Link to="/customers">Back</Link>
      </p>
    );

  const customer = result.data;
  if (editing) return <CustomerForm key={customer.id} customer={customer} />;

  return (
    <section>
      <h1>Customer details – {formatCustomerId(customer.id)}</h1>
      <dl>
        <dt>Full name</dt>
        <dd>{customer.name}</dd>
        <dt>PAN</dt>
        <dd>{customer.pan}</dd>
        <dt>Date of birth</dt>
        <dd>{customer.dob}</dd>
        <dt>Mobile</dt>
        <dd>{customer.mobile}</dd>
        <dt>Email</dt>
        <dd>{customer.email}</dd>
        <dt>Address</dt>
        <dd>{customer.address}</dd>
        <dt>Status</dt>
        <dd>{customer.status}</dd>
      </dl>
      <div className="toolbar">
        <Link to="/customers">Back to customers</Link>
        <Link className="button" to={"/customers/" + customer.id + "/edit"}>
          Edit customer
        </Link>
      </div>
    </section>
  );
}
