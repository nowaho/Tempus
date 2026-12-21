import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { SessionTableWidget } from "@/widgets/SessionTableWidget";
import { SessionTimeline } from "@/widgets/SessionTimeline";
import { FullFocusTimer } from "./FullFocusTimer/FullFocusTimer";
import { motion } from "framer-motion";

function SessionsPage() {
  const { hash } = useLocation();
  const recentSessionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hash === "#recent-sessions") {
      recentSessionsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [hash]);

  return (
    <motion.div
      className="flex w-full min-w-0 flex-col gap-6"
      aria-labelledby="sessions-title"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <FullFocusTimer />
      <SessionTimeline />
      <div id="recent-sessions" ref={recentSessionsRef}>
        <SessionTableWidget variant="long" />
      </div>
    </motion.div>
  );
}

export const Component = SessionsPage;
