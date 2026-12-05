import React, { useState } from "react";
import SEO from '../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Contact" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const ContactPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<null | "idle" | "sending" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  const validate = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorText("Please complete all fields.");
      return false;
    }
    const re = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!re.test(email)) {
      setErrorText("Please enter a valid email.");
      return false;
    }
    setErrorText("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) throw new Error("Server error");

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error(error);
      setStatus("error");
      setErrorText("Unable to send message right now. Please email support@innoview.io.");
    }
  };

  return (
    <>
      <SEO
        title="Contact Us | EMI Calculator India"
        description="Contact EMI Calculator India for support, suggestions or partnership inquiries."
        pathname="/contact"
        structuredData={[breadcrumbSchema]}
      />

      <main className="max-w-3xl mx-auto px-6 py-16">
        <Breadcrumbs items={breadcrumbItems} />
        <h1 className="text-3xl font-semibold text-sky-700 mb-4">Contact Us</h1>

        <p className="mb-6 text-gray-700">
          Questions about EMI calculations, website issues, or contributions? Fill the form below and we will respond within 2 business days. You can also email us directly at
          <a href="mailto:support@innoview.io" className="text-sky-600 ml-1"> support@innoview.io</a>.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} name="name" className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} name="email" type="email" className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Message</label>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} name="message" rows={6} className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
          </div>

          {errorText && <p className="text-sm text-red-600">{errorText}</p>}

          <div>
            <button type="submit" disabled={status === "sending"} className="bg-sky-600 text-white px-4 py-2 rounded-md">
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
          </div>

          {status === "success" && <p className="text-sm text-green-600">Thanks — your message was sent.</p>}
          {status === "error" && <p className="text-sm text-red-600">{errorText}</p>}
        </form>
      </main>
    </>
  );
};

export default ContactPage;
