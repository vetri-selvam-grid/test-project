"use client";

import { useState, useEffect } from "react";
import { database } from "../firebase";
import { ref, onValue, set, increment } from "firebase/database";

export default function Home() {
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Reference to the counter in Firebase Realtime Database
    const countRef = ref(database, "counter");

    // Listen for changes to the counter value
    const unsubscribe = onValue(countRef, (snapshot) => {
      const value = snapshot.val();
      setCount(value !== null ? value : 0);
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const handleIncrement = () => {
    const countRef = ref(database, "counter");
    set(countRef, increment(1));
  };

  const handleDecrement = () => {
    const countRef = ref(database, "counter");
    set(countRef, increment(-1));
  };

  const handleReset = () => {
    const countRef = ref(database, "counter");
    set(countRef, 0);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black">
        <div className="flex flex-col items-center gap-8">
          <h1 className="text-4xl font-bold text-black dark:text-zinc-50">
            Firebase Counter App
          </h1>

          {loading ? (
            <div className="text-lg text-zinc-600 dark:text-zinc-400">
              Loading...
            </div>
          ) : (
            <>
              <div className="text-6xl font-bold text-black dark:text-zinc-50">
                {count}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={handleDecrement}
                  className="flex h-14 w-32 items-center justify-center rounded-full bg-red-500 px-6 text-lg font-semibold text-white transition-colors hover:bg-red-600 active:scale-95"
                >
                  - Decrement
                </button>

                <button
                  onClick={handleReset}
                  className="flex h-14 w-32 items-center justify-center rounded-full border-2 border-zinc-300 bg-white px-6 text-lg font-semibold text-black transition-colors hover:bg-zinc-50 active:scale-95 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800"
                >
                  Reset
                </button>

                <button
                  onClick={handleIncrement}
                  className="flex h-14 w-32 items-center justify-center rounded-full bg-green-500 px-6 text-lg font-semibold text-white transition-colors hover:bg-green-600 active:scale-95"
                >
                  + Increment
                </button>
              </div>

              <p className="max-w-md text-center text-sm text-zinc-600 dark:text-zinc-400">
                This counter is synced in real-time with Firebase Realtime
                Database. Open this page in multiple tabs to see the
                synchronization!
              </p>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
