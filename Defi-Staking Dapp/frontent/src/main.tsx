import React from "react";
import { StrictMode } from "react";

import { createRoot } from "react-dom/client";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { config } from "./wagmi";
import App from "./App.tsx";
import "./index.css"; // Tailwind CSS ইমপোর্ট

// wagmi এর ডেটা ক্যাশিং ও কোয়েরির জন্য QueryClient তৈরি করা হচ্ছে
const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* পুরো অ্যাপকে WagmiProvider ও QueryClientProvider দিয়ে র‍্যাপ করা হয়েছে */}
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </WagmiProvider>
  </StrictMode>
);