import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../app/AuthContext";
import { errorText } from "../../api/client";
import { Field } from "../../components/Field";
import { AuthShell } from "./AuthShell";

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [f, setF] = useState({
    fullName: "",
    familyName: "",
    username: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Controlled input: the value lives in state, every keystroke updates it.
  const bind = (k: keyof typeof f) => ({
    value: f[k],
    onChange: (e: ChangeEvent<HTMLInputElement>) => {
      const v = e.target.value;
      setF((p) => ({ ...p, [k]: v }));
    },
  });

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (f.password !== f.confirm)
      return setError("The two passwords do not match.");
    setBusy(true);
    setError("");
    try {
      await register({
        fullName: f.fullName,
        familyName: f.familyName,
        username: f.username,
        password: f.password,
      });
      navigate("/");
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell subtitle="Create your own family workspace.">
      <form onSubmit={submit} className="stack">
        <Field
          label="Your full name"
          autoComplete="name"
          required
          {...bind("fullName")}
        />
        <Field
          label="Family name"
          placeholder="e.g. Kumawat Family"
          {...bind("familyName")}
        />
        <Field
          label="Username"
          autoComplete="username"
          required
          {...bind("username")}
        />
        <Field
          label="Password"
          type="password"
          autoComplete="new-password"
          required
          {...bind("password")}
        />
        <Field
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          required
          {...bind("confirm")}
        />
        {error && <div className="err">{error}</div>}
        <button className="btn" disabled={busy}>
          {busy ? "Creating…" : "Create account"}
        </button>
      </form>
      <p className="mu">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </AuthShell>
  );
}
