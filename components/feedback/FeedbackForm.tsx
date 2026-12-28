"use client";

import { useState } from "react";
import { useFeedbackStore } from "@/store/feedbackStore";

export default function FeedbackForm() {
  const [customerName, setCustomerName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [source, setSource] = useState("review");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const addFeedback = useFeedbackStore((state) => state.addFeedback);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer_name: customerName,
          message,
          rating,
          source,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to create feedback");
      }

      addFeedback(result.feedback);
      // Temporary success message
      // alert("Feedback created successfully!");

      // Reset form
      setCustomerName("");
      setMessage("");
      setRating(5);
      setSource("review");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border p-6">
      <h2 className="text-xl font-semibold">Add Feedback</h2>

      <div>
        <label htmlFor="customerName" className="mb-1 block">
          Customer Name
        </label>
        <input
          id="customerName"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full rounded-lg border p-2"
          placeholder="Enter customer name"
          required
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block">
          Feedback
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-lg border p-2"
          placeholder="Enter customer feedback"
          required
        />
      </div>

      <div>
        <label htmlFor="rating" className="mb-1 block">
          Rating
        </label>
        <select
          id="rating"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="w-full rounded-lg border p-2"
        >
          {[1, 2, 3, 4, 5].map((value) => (
            <option key={value} value={value}>
              {value} Star
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="source" className="mb-1 block">
          Feedback Source
        </label>
        <select
          id="source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="w-full rounded-lg border p-2"
        >
          <option value="review">Review</option>
          <option value="survey">Survey</option>
          <option value="support">Support</option>
        </select>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-indigo-600 px-5 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save Feedback"}
      </button>
    </form>
  );
}