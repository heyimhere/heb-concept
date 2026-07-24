"use client";

import { MotionConfig } from "motion/react";

// reducedMotion="user" makes Motion honor the OS "reduce motion" setting
// globally: transform/layout animations are skipped, gentle fades remain.
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
