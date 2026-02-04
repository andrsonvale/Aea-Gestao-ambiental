"use server";

export async function syncSubmissions(submissions: any[]): Promise<{ success: boolean; message: string }> {
  console.log("Syncing submissions to server...", submissions);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Simulate a 10% failure rate for demonstration
  if (Math.random() > 0.9) {
    console.error("Failed to sync submissions.");
    return { success: false, message: "Failed to connect to the server. Please try again later." };
  }

  console.log("Sync successful.");
  return { success: true, message: `${submissions.length} submission(s) synced successfully.` };
}
