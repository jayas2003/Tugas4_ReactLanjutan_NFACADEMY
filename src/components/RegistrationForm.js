// src/components/RegistrationForm.jsx
import React, { useState } from "react";

/**
 * RegistrationForm
 * Fields: fullName, email, username, password
 * Simple validation: required, email format, username length, password strength
 * Shows inline errors and a success message on "submit".
 */

export default function RegistrationForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  function validate(values) {
    const e = {};

    if (!values.fullName.trim()) e.fullName = "Nama lengkap wajib diisi.";
    if (!values.email.trim()) {
      e.email = "Email wajib diisi.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      e.email = "Format email tidak valid.";
    }

    if (!values.username.trim()) {
      e.username = "Username wajib diisi.";
    } else if (values.username.length < 3) {
      e.username = "Username minimal 3 karakter.";
    }

    if (!values.password) {
      e.password = "Password wajib diisi.";
    } else if (values.password.length < 6) {
      e.password = "Password minimal 6 karakter.";
    } else {
      // simple strength check
      const strengthPoints =
        (/[A-Z]/.test(values.password) ? 1 : 0) +
        (/[0-9]/.test(values.password) ? 1 : 0) +
        (/[^A-Za-z0-9]/.test(values.password) ? 1 : 0);
      if (strengthPoints < 1) {
        e.password = "Gunakan kombinasi huruf besar, angka atau simbol untuk keamanan lebih baik.";
      }
    }

    return e;
  }

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    // live-clear single field error
    setErrors((err) => ({ ...err, [e.target.name]: undefined }));
    setSuccessMessage("");
  };

  const onSubmit = async (evt) => {
    evt.preventDefault();
    setSuccessMessage("");
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    setSubmitting(true);
    try {
      // Simulasi request — ganti URL dengan endpoint backend Anda (contoh: /api/register)
      // Jika belum ada backend, Anda bisa skip fetch dan anggap berhasil.
      // Contoh:
      // const res = await fetch("/api/register", { method: "POST", body: JSON.stringify(form), headers: { "Content-Type": "application/json" }});
      // if (!res.ok) throw new Error("Server error");
      await new Promise((r) => setTimeout(r, 800)); // simulasi delay

      // reset form (atau redirect ke halaman login)
      setForm({ fullName: "", email: "", username: "", password: "" });
      setSuccessMessage("Registrasi berhasil! Silakan cek email untuk verifikasi (jika ada).");
    } catch (err) {
      setErrors({ general: "Terjadi kesalahan saat mendaftar. Coba lagi." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">Daftar Akun</h2>
      <form onSubmit={onSubmit} noValidate>
        {errors.general && (
          <div role="alert" className="mb-4 text-red-700">
            {errors.general}
          </div>
        )}

        <label className="block mb-3">
          <span className="text-sm font-medium">Nama Lengkap</span>
          <input
            name="fullName"
            value={form.fullName}
            onChange={onChange}
            className={`w-full mt-1 p-2 border rounded ${errors.fullName ? "border-red-500" : "border-gray-300"}`}
            placeholder="Contoh: Budi Santoso"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "err-fullName" : undefined}
          />
          {errors.fullName && <p id="err-fullName" className="text-sm text-red-600 mt-1">{errors.fullName}</p>}
        </label>

        <label className="block mb-3">
          <span className="text-sm font-medium">Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={onChange}
            className={`w-full mt-1 p-2 border rounded ${errors.email ? "border-red-500" : "border-gray-300"}`}
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
          />
          {errors.email && <p id="err-email" className="text-sm text-red-600 mt-1">{errors.email}</p>}
        </label>

        <label className="block mb-3">
          <span className="text-sm font-medium">Username</span>
          <input
            name="username"
            value={form.username}
            onChange={onChange}
            className={`w-full mt-1 p-2 border rounded ${errors.username ? "border-red-500" : "border-gray-300"}`}
            placeholder="username123"
            aria-invalid={!!errors.username}
            aria-describedby={errors.username ? "err-username" : undefined}
          />
          {errors.username && <p id="err-username" className="text-sm text-red-600 mt-1">{errors.username}</p>}
        </label>

        <label className="block mb-4">
          <span className="text-sm font-medium">Password</span>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={onChange}
            className={`w-full mt-1 p-2 border rounded ${errors.password ? "border-red-500" : "border-gray-300"}`}
            placeholder="Minimal 6 karakter"
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "err-password" : undefined}
          />
          {errors.password && <p id="err-password" className="text-sm text-red-600 mt-1">{errors.password}</p>}
          <p className="text-xs text-gray-500 mt-1">Gunakan kombinasi huruf, angka, dan simbol untuk keamanan.</p>
        </label>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-60"
          >
            {submitting ? "Mendaftarkan..." : "Daftar"}
          </button>

          <button
            type="button"
            onClick={() => setForm({ fullName: "", email: "", username: "", password: "" })}
            className="px-3 py-2 rounded border"
          >
            Reset
          </button>
        </div>

        {successMessage && (
          <div role="status" className="mt-4 p-3 bg-green-100 text-green-800 rounded">
            {successMessage}
          </div>
        )}
      </form>
    </div>
  );
}
