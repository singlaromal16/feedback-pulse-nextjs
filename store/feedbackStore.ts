import { create } from "zustand";

import { Feedback } from "@/types/feedback";

type FeedbackStore = {
    feedbacks : Feedback[];
    loading : boolean;
    error : string | null;
    setFeedbacks : (feedbacks : Feedback[]) => void;
    addFeedback :  (feedback : Feedback) => void;
    setLoading: (loading : boolean) => void;
    setError: (error : string | null) => void;
    fetchFeedbacks : () => Promise<void>;
}


export const useFeedbackStore = create<FeedbackStore>((set) => 
({
    feedbacks: [],
    error: null,
    loading: false,

    setFeedbacks: (feedbacks) => set({feedbacks}),

    addFeedback: (feedback) => set((state)=>({
        feedbacks : [feedback, ...state.feedbacks]
    })),
    
    setLoading: (loading) => set({loading}),

    setError: (error) => set({error}),

    fetchFeedbacks: async () => {
        set({ loading: true, error: null });
    
        try {
          const response = await fetch("/api/feedback", {
            cache: "no-store",
          });
    
          if (!response.ok) {
            throw new Error("Failed to fetch feedback");
          }
    
          const result = await response.json();
    
          set({ feedbacks: result.feedback ?? [] });
        } catch (error) {
          set({
            error:
              error instanceof Error
                ? error.message
                : "Something went wrong",
          });
        } finally {
          set({ loading: false });
        }
      },
}))