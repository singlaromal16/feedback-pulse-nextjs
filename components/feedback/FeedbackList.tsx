
"use client";

import { useEffect, useState } from "react";

import { Feedback } from "@/types/feedback";

// type Feedback = {
//     _id: string;
//     customer_name: string;
//     message: string;
//     rating: number;
//     source: string;
//     created_at: Date;
//   };

  type FeedbackListProps = {
    feedbacks: Feedback[];
  };

export default function FeedbackList({feedbacks}: FeedbackListProps) {

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">
          Customer Feedback
        </h2>
        <p className="text-sm text-gray-500">
          Review feedback submitted by your customers.
        </p>
      </div>

      {feedbacks.map((feedback) => (
        <div
          key={feedback._id}
          className="border rounded-lg p-4 space-y-3"
        >
          <div className="flex justify-between items-center">
            <h3 className="font-semibold">
              {feedback.customer_name}
            </h3>

            <span className="text-sm">
              ⭐ {feedback.rating}/5
            </span>
          </div>

          <p className="text-gray-600">
            {feedback.message}
          </p>

          <div className="flex justify-between text-sm text-gray-500">
            <span>Source: {feedback.source}</span>

            {feedback.created_at && (
              <span>
                {new Date(
                  feedback.created_at
                ).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
