// <section className="max-w-7xl mx-auto my-20">
//   <div className="max-w-2xl mx-auto flex flex-col items-center space-y-3">
//     <div className="text-sm bg-blue-100 text-blue-600 font-semibold rounded-full w-fit px-2 py-0.5">
//       Apple Silicon & macOS Sequoia ready!
//     </div>
//     <h1 className="text-6xl text-center font-semibold">
//       Capture your Mac’s screen like a pro.
//     </h1>
//     <div className="w-full h-[720px] text-center bg-gray-400 my-10 rounded-xl" />
//   </div>
// </section>

"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type Status = "" | "loading" | "success" | "error" | "exists";

interface WaitlistEntry {
  id: number;
  email: string;
  joined_at: string;
}

export default function Hero() {
  const [email, setEmail] = useState<string>("");
  const [status, setStatus] = useState<Status>("");
  const [message, setMessage] = useState<string>("");
  const [waitlistCount, setWaitlistCount] = useState<number>(3);

  // Email validation regex
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Fetch waitlist count on component mount
  useEffect(() => {
    const fetchWaitlistCount = async (): Promise<void> => {
      try {
        const { count, error } = await supabase
          .from("waitlist")
          .select("*", { count: "exact", head: true });

        if (error) {
          console.error("Count fetch error:", error.message);
          setWaitlistCount(3); // fallback to default
          return;
        }

        setWaitlistCount(count || 3);
      } catch (error) {
        console.error("Error fetching waitlist count:", error);
        setWaitlistCount(3); // fallback to default
      }
    };

    fetchWaitlistCount();
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    setStatus("");
    setMessage("");

    // Validate email
    if (!email.trim()) {
      setStatus("error");
      setMessage("Please enter your email");
      return;
    }

    if (!isValidEmail(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address");
      return;
    }

    setStatus("loading");

    try {
      // Check if email already exists
      const { data: existingUser, error: checkError } = await supabase
        .from("waitlist")
        .select("email")
        .eq("email", email.toLowerCase().trim())
        .single();

      if (checkError && checkError.code !== "PGRST116") {
        throw new Error(`Database check failed: ${checkError.message}`);
      }

      if (existingUser) {
        setStatus("exists");
        setMessage("You're already on the waitlist! 🎉");
        return;
      }

      // Add to waitlist
      const { error: insertError } = await supabase
        .from("waitlist")
        .insert([{ email: email.toLowerCase().trim() }])
        .select()
        .returns<WaitlistEntry[]>();

      if (insertError) {
        throw new Error(`Failed to join waitlist: ${insertError.message}`);
      }

      setStatus("success");
      setMessage("Successfully joined the waitlist! 🚀");
      setEmail("");
      setWaitlistCount((prev) => prev + 1);
    } catch (error) {
      console.error("Error:", error);
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setEmail(e.target.value);
    // Clear any existing status when user starts typing
    if (status && message) {
      setStatus("");
      setMessage("");
    }
  };

  return (
    <div className="text-center h-[calc(100vh-72px)] flex flex-col gap-4 items-center justify-center">
      <h1 className="font-bold text-4xl max-w-2xl mx-auto">
        Join our waitlist for exclusive updates and early access.
      </h1>

      <p className="text-gray-600">
        Join {waitlistCount.toLocaleString()}+ creators already on the waitlist
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-3 w-full justify-center px-3"
      >
        <div>
          <input
            className={`px-8 py-4 rounded-full border w-full sm:w-[400px] transition-colors ${
              status === "error"
                ? "bg-red-50 border-red-300 focus:border-red-500 focus:ring-red-200"
                : status === "success"
                ? "bg-green-50 border-green-300 focus:border-green-500 focus:ring-green-200"
                : status === "exists"
                ? "bg-yellow-50 border-yellow-300 focus:border-yellow-500 focus:ring-yellow-200"
                : "bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-200"
            } focus:outline-none focus:ring-2`}
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="Enter your email"
            disabled={status === "loading"}
          />
          {message && (
            <p
              className={`text-sm font-medium mt-2 transition-opacity ${
                status === "error"
                  ? "text-red-500"
                  : status === "success"
                  ? "text-green-500"
                  : status === "exists"
                  ? "text-yellow-600"
                  : "text-gray-500"
              }`}
            >
              {message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className={`font-semibold h-[56px] w-full sm:w-[156.26px] text-white px-8 py-4 rounded-full transition-all ${
            status === "loading"
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600 active:transform active:scale-95"
          }`}
        >
          {status === "loading" ? (
            <div className="flex items-center justify-center gap-1">
              <div className="h-2 w-2 animate-bounce rounded-full bg-white"></div>
              <div
                className="h-2 w-2 animate-bounce rounded-full bg-white"
                style={{ animationDelay: "0.1s" }}
              ></div>
              <div
                className="h-2 w-2 animate-bounce rounded-full bg-white"
                style={{ animationDelay: "0.2s" }}
              ></div>
            </div>
          ) : (
            "Join Waitlist"
          )}
        </button>
      </form>
    </div>
  );
}
