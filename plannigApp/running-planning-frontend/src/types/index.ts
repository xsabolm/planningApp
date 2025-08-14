export interface RunPlan {
    id: string;
    title: string;
    distance: number; // in kilometers
    duration: number; // in minutes
    date: Date;
}

export interface User {
    id: string;
    name: string;
    email: string;
}

export interface Feedback {
    id: string;
    userId: string;
    runPlanId: string;
    comment: string;
    rating: number; // 1 to 5 scale
}