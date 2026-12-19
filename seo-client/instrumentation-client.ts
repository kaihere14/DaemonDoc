import { startAnalytics } from "@/lib/consent";

// Runs before hydration, so the consent banner can read a stored answer on its
// first render.
startAnalytics();
