
import {
    MessageSquare,
    ThumbsUp,
    ThumbsDown,
    MinusCircle,
  } from "lucide-react";
  
  import StatsCard from "@/components/dashboard/StatsCard";
  import FeedbackForm from "@/components/feedback/FeedbackForm";
  
  const stats = [
    {
      title: "Total Feedback",
      value: "2,450",
      description: "Customer responses",
      icon: <MessageSquare size={20} />,
    },
    {
      title: "Positive Feedback",
      value: "1,680",
      description: "68.5% of total feedback",
      icon: <ThumbsUp size={20} />,
    },
    {
      title: "Negative Feedback",
      value: "420",
      description: "17.1% of total feedback",
      icon: <ThumbsDown size={20} />,
    },
    {
      title: "Neutral Feedback",
      value: "350",
      description: "14.2% of total feedback",
      icon: <MinusCircle size={20} />,
    },
  ];
  
  export default function DashboardPage() {
    return (
      <main className="min-h-screen bg-gray-50 p-6 md:p-10">
        <div className="mx-auto max-w-7xl">
  
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Feedback Overview
            </h1>
  
            <p className="mt-2 text-gray-500">
              Understand what your customers are saying.
            </p>
          </div>

          <FeedbackForm />
  
          <section
            aria-label="Feedback statistics"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {stats.map((item) => (
              <StatsCard
                key={item.title}
                {...item}
              />
            ))}
          </section>
  
        </div>
      </main>
    );
  }
  