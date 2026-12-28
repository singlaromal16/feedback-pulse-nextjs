
export type Sentiment =
  | "positive"
  | "negative"
  | "neutral"
  | "pending";

export type FeedbackSource =
  | "review"
  | "survey"
  | "support";

export interface Feedback {
  _id: string;
  customer_name: string;
  message: string;
  rating: number;
  sentiment?: Sentiment;
  source: FeedbackSource;
  created_at: Date;
  updated_at?: Date;
}

export interface AIInsight {
  summary: string;
  recommendations: string[];
  created_at: Date;
}
