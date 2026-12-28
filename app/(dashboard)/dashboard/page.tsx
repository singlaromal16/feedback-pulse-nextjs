"use client";

import { useEffect, useState } from "react";
import { MessageSquare, ThumbsUp, MinusCircle, ThumbsDown } from "lucide-react";

import FeedbackForm from "@/components/feedback/FeedbackForm";
import StatsCard from "@/components/dashboard/StatsCard";
import FeedbackList from "@/components/feedback/FeedbackList";
import {Feedback} from "@/types/feedback";
import { useFeedbackStore } from "@/store/feedbackStore";

// type Feedback = {
//   _id: string;
//   customer_name: string;
//   message: string;
//   rating: number;
//   source: string;
//   created_at: Date;
// };

export default function Dashboard() {
  // const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  // const [loading, setLoading] = useState(true);
  const feedbacks = useFeedbackStore((state) => state.feedbacks);
  const loading = useFeedbackStore((state) => state.loading);
  const fetchFeedbacks = useFeedbackStore((state) => state.fetchFeedbacks);

  // useEffect(() => {
  //   const fetchFeedback = async () => {
  //     try {
  //       const response = await fetch("/api/feedback", {
  //         cache: "no-store",
  //       });

  //       if (!response.ok) {
  //         throw new Error("Failed to fetch feedback");
  //       }

  //       const result = await response.json();
  //       setFeedbacks(result.feedback || []);
  //     } catch (error) {
  //       console.error("Error fetching feedback:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchFeedback();
  // }, []);


  useEffect(()=>{
    fetchFeedbacks();
  }, [fetchFeedbacks])

  const totalFeedback = feedbacks.length;

  const positiveFeedback = feedbacks.filter(
    (item) => item.rating >= 4
  ).length;

  const neutralFeedback = feedbacks.filter(
    (item) => item.rating === 3
  ).length;

  const negativeFeedback = feedbacks.filter(
    (item) => item.rating <= 2
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Dashboard Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Feedback Dashboard
          </h1>
          <p className="text-gray-500 mt-2">
            Monitor and understand your customer feedback.
          </p>
        </div>

        {/* Feedback Form */}
        <section className="bg-white border rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-5">
            Submit Feedback
          </h2>

          <FeedbackForm />
        </section>

        {/* Statistics Cards */}
        <section>
          <h2 className="text-xl font-semibold mb-5">
            Feedback Overview
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatsCard
              title="Total Feedback"
              value={totalFeedback}
              description="All customer feedback"
              icon={<MessageSquare className="text-blue-500" />}
            />

            <StatsCard
              title="Positive Feedback"
              value={positiveFeedback}
              description="Ratings of 4 or 5"
              icon={<ThumbsUp className="text-green-500" />}
            />

            <StatsCard
              title="Neutral Feedback"
              value={neutralFeedback}
              description="Rating of 3"
              icon={<MinusCircle className="text-yellow-500" />}
            />

            <StatsCard
              title="Negative Feedback"
              value={negativeFeedback}
              description="Ratings of 1 or 2"
              icon={<ThumbsDown className="text-red-500" />}
            />
          </div>
        </section>

        {/* Feedback List */}
        <section className="bg-white border rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-5">
            Recent Feedback
          </h2>

          {loading ? (
            <p className="text-gray-500">Loading feedback...</p>
          ) : (
            <FeedbackList feedbacks={feedbacks} />
          )}
        </section>

      </div>
    </div>
  );
}