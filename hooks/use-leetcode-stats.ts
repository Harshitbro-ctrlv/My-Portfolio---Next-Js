"use client";

import { useEffect, useRef, useState } from "react";
import { leetcodeStats as fallbackStats } from "@/lib/profile";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";

/** Mirrors the payload from `/api/leetcode`, which the static snapshot also satisfies. */
export interface LeetcodeStats {
  username: string;
  profileUrl: string;
  totalSolved: number;
  easy: number;
  medium: number;
  hard: number;
  totalEasy?: number;
  totalMedium?: number;
  totalHard?: number;
  activeDays?: number;
  maxStreak?: number;
  rank?: string;
  recentProblems: string[];
}

/**
 * Live LeetCode stats, with the last-known snapshot rendered until they land.
 *
 * Nothing here is fabricated: the snapshot in `lib/profile.ts` is what the
 * profile last reported, and it is replaced wholesale once the API answers.
 * `recentProblems` is the one exception — the live route returns that list
 * empty, so the snapshot's entries are kept rather than blanking the panel.
 *
 * Shared by the home preview and `/leetcode` so the two can never disagree.
 */
export function useLeetcodeStats(username = "mish123_harshit") {
  const [stats, setStats] = useState<LeetcodeStats>(fallbackStats);
  const [isLive, setIsLive] = useState(false);
  const { isLowEnd } = useDeviceCapabilities();
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    let intervalId: number | null = null;

    async function fetchStats() {
      if (document.hidden) return;

      try {
        const response = await fetch(`/api/leetcode?username=${encodeURIComponent(username)}`, {
          cache: "no-store",
        });
        if (!response.ok) return;

        const data = (await response.json()) as LeetcodeStats;
        if (!isMountedRef.current) return;

        setStats((previous) => ({
          ...data,
          recentProblems: data.recentProblems?.length
            ? data.recentProblems
            : previous.recentProblems,
        }));
        setIsLive(true);
      } catch {
        // The snapshot is already on screen — nothing to do.
      }
    }

    fetchStats();
    intervalId = window.setInterval(fetchStats, isLowEnd ? 30 * 60 * 1000 : 15 * 60 * 1000);

    const onVisibility = () => {
      if (!document.hidden) fetchStats();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      isMountedRef.current = false;
      if (intervalId) window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [isLowEnd, username]);

  return { stats, isLive };
}
