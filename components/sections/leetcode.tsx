"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { leetcodeStats as defaultStats } from "@/lib/profile";
import { SectionHeading } from "@/components/ui/motion";

interface LeetcodeStats {
  username: string;
  profileUrl: string;
  totalSolved: number;
  easy: number;
  medium: number;
  hard: number;
  totalEasy: number;
  totalMedium: number;
  totalHard: number;
  activeDays: number;
  maxStreak: number;
  rank: string;
  recentProblems: string[];
}

export function LeetCode() {
  const [leetcodeStats, setLeetcodeStats] = useState<LeetcodeStats>(defaultStats);

  useEffect(() => {
    let isMounted = true;

    async function fetchLeetcodeData() {
      try {
        const response = await fetch("/api/leetcode?username=mish123_harshit", {
          cache: "no-store"
        });
        if (response.ok) {
          const data = await response.json();
          if (isMounted) {
            setLeetcodeStats(data);
          }
        }
      } catch (error) {
        console.error("Failed to fetch LeetCode stats:", error);
      }
    }

    fetchLeetcodeData();
    const intervalId = window.setInterval(fetchLeetcodeData, 10 * 60 * 1000);

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <section id="leetcode" className="py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading eyebrow="Algorithm" title="Problem solving." description="Consistent practice and algorithmic thinking." />
        
        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1fr] items-start">
          
          <div className="p-8 rounded-3xl bg-surface border border-muted/10 flex flex-col h-full">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-muted mb-1">@{leetcodeStats.username}</p>
                <h3 className="text-2xl font-medium text-foreground">LeetCode Stats</h3>
              </div>
              <a href={leetcodeStats.profileUrl} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition-colors" aria-label="View LeetCode Profile">
                <ArrowTopRightOnSquareIcon className="h-5 w-5" />
              </a>
            </div>

            <div className="flex-1 grid grid-cols-2 gap-8 mb-8">
              <div>
                <p className="text-sm font-medium text-muted mb-1">Total Solved</p>
                <p className="text-5xl font-semibold text-foreground tracking-tight">{leetcodeStats.totalSolved}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted mb-1">Global Rank</p>
                <p className="text-3xl font-medium text-foreground tracking-tight mt-3">#{leetcodeStats.rank}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-muted/10">
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted">Easy</p>
                <p className="text-lg font-medium text-foreground">{leetcodeStats.easy} <span className="text-xs text-muted/50">/ {leetcodeStats.totalEasy}</span></p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted">Medium</p>
                <p className="text-lg font-medium text-foreground">{leetcodeStats.medium} <span className="text-xs text-muted/50">/ {leetcodeStats.totalMedium}</span></p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted">Hard</p>
                <p className="text-lg font-medium text-foreground">{leetcodeStats.hard} <span className="text-xs text-muted/50">/ {leetcodeStats.totalHard}</span></p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="p-8 rounded-3xl bg-surface border border-muted/10">
              <h3 className="text-lg font-medium text-foreground mb-6">Activity</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted mb-1">Active Days</p>
                  <p className="text-2xl font-medium text-foreground">{leetcodeStats.activeDays}</p>
                </div>
                <div>
                  <p className="text-sm text-muted mb-1">Max Streak</p>
                  <p className="text-2xl font-medium text-foreground">{leetcodeStats.maxStreak}</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-surface border border-muted/10 flex-1">
              <h3 className="text-lg font-medium text-foreground mb-4">Focus Areas</h3>
              <div className="flex flex-wrap gap-2">
                {["Strings", "Arrays", "Two Pointers", "Sliding Window", "Stack", "Palindrome", "Hashing", "C++", "Python"].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-muted/10 text-xs font-medium text-foreground">{tag}</span>
                ))}
              </div>
              <p className="mt-6 text-sm text-muted leading-relaxed">
                Practicing data structures and algorithms to strengthen core engineering logic, optimize solutions, and write performant code.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
