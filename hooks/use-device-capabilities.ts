"use client";

import { useEffect, useState } from "react";

interface NavigatorWithDeviceMemory extends Navigator {
  deviceMemory?: number;
}

interface NavigatorWithConnection extends Navigator {
  connection?: {
    effectiveType?: string;
    saveData?: boolean;
  };
}

export interface DeviceCapabilities {
  isLowEnd: boolean;
  prefersReducedMotion: boolean;
  hasLowMemory: boolean;
  hasFewCores: boolean;
  connectionSlow: boolean;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>({
    isLowEnd: false,
    prefersReducedMotion: false,
    hasLowMemory: false,
    hasFewCores: false,
    connectionSlow: false,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const nav = navigator as NavigatorWithDeviceMemory;
    const hasLowMemory = nav.deviceMemory !== undefined && nav.deviceMemory <= 4;
    const hasFewCores = navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency <= 4;

    let connectionSlow = false;
    const navConn = navigator as NavigatorWithConnection;
    if (navConn.connection) {
      connectionSlow = navConn.connection.effectiveType === "slow-2g" || navConn.connection.effectiveType === "2g" || navConn.connection.saveData === true;
    }

    const isLowEnd = prefersReducedMotion || hasLowMemory || hasFewCores || connectionSlow;

    setCapabilities({
      isLowEnd,
      prefersReducedMotion,
      hasLowMemory,
      hasFewCores,
      connectionSlow,
    });
  }, []);

  return capabilities;
}