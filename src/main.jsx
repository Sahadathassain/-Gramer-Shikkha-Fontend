import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "./index.css";
import { AuthProvider } from "./lib/auth.jsx";
import { restoreDownloads, resumeDownloads } from "./lib/downloads.js";
import { online } from "./lib/store.js";
import { flush } from "./lib/sync.js";
import router from "./routes.jsx";

const client = new QueryClient({
  defaultOptions: {
    // "always": our own fetcher falls back to what is stored on the device.
    queries: { networkMode: "always", staleTime: 60_000, refetchOnWindowFocus: false, retry: (n, e) => n < 2 && e.status >= 500 },
    mutations: { networkMode: "always" },
  },
});

restoreDownloads().catch(console.error);
online.subscribe(() => {
  if (!online.get()) return;
  flush();
  resumeDownloads();
  client.invalidateQueries();
});
// "online" events are unreliable on some phones, so also try when the app is reopened.
document.addEventListener("visibilitychange", () => { if (!document.hidden) flush(); });

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={client}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>
);
