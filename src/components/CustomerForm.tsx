import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCreateCustomer, useUpdateCustomer } from "../hooks/useCustomers";
import type { Customer, CustomerInput } from "../types/customer";

const emptyForm: CustomerInput = {
  name: "",
  pan: "",
  mobile: "",
  email: "",
  dob: "",
  address: "",
  status: "Active",
};

export default function CustomerForm({ customer }: { customer?: Customer }) {
  const [form, setForm] = useState<CustomerInput>(customer || emptyForm);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const create = useCreateCustomer();
  const update = useUpdateCustomer();
  const saving = create.isPending || update.isPending;

  function change(field: keyof CustomerInput, value: string) {
    setForm({ ...form, [field]: value });
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    setError("");
    const adultDate = new Date();
    adultDate.setFullYear(adultDate.getFullYear() - 18);

    if (form.name.trim().length < 3 || !form.address.trim()) {
      return setError("Enter a valid name and address.");
    }
    if (!/^[A-Z]{5}\d{4}[A-Z]$/.test(form.pan)) {
      return setError("PAN must use the format ABCDE1234F.");
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      return setError("Enter a valid 10-digit mobile number.");
    }
    if (new Date(form.dob) > adultDate) {
      return setError("Customer must be at least 18 years old.");
    }

    try {
      const data: CustomerInput = {
        name: form.name.trim(),
        pan: form.pan,
        mobile: form.mobile,
        email: form.email,
        dob: form.dob,
        address: form.address.trim(),
        status: form.status,
      };
      if (customer) {
        await update.mutateAsync({ id: customer.id, data });
      } else {
        await create.mutateAsync(data);
      }
      navigate("/customers");
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to save customer.",
      );
    }
  }

  return (
    <section>
      <h1>{customer ? "Edit customer" : "Add customer"}</h1>
      {error && <p role="alert">{error}</p>}
      <form onSubmit={save}>
        <fieldset disabled={saving}>
          <label>
            Full name
            <input
              required
              value={form.name}
              onChange={(e) => change("name", e.target.value)}
            />
          </label>
          <label>
            PAN
            <input
              required
              maxLength={10}
              value={form.pan}
              onChange={(e) => change("pan", e.target.value.toUpperCase())}
            />
          </label>
          <label>
            Date of birth
            <input
              required
              type="date"
              value={form.dob}
              onChange={(e) => change("dob", e.target.value)}
            />
          </label>
          <label>
            Mobile number
            <input
              required
              type="tel"
              maxLength={10}
              value={form.mobile}
              onChange={(e) => change("mobile", e.target.value)}
            />
          </label>
          <label>
            Email
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => change("email", e.target.value)}
            />
          </label>
          <label>
            Address
            <textarea
              required
              value={form.address}
              onChange={(e) => change("address", e.target.value)}
            />
          </label>
          <label>
            Status
            <select
              value={form.status}
              onChange={(e) => change("status", e.target.value)}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </label>
          <button type="submit">
            {saving ? "Saving..." : "Save customer"}
          </button>
        </fieldset>
      </form>
      <Link to="/customers">Cancel</Link>
    </section>
  );
}
