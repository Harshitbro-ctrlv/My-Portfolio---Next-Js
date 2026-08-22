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
  isMobile: boolean;
  deviceMemory: number | null;
  hardwareConcurrency: number | null;
  prefersReducedData: boolean;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>({
    isLowEnd: false,
    prefersReducedMotion: false,
    hasLowMemory: false,
    hasFewCores: false,
    connectionSlow: false,
    isMobile: false,
    deviceMemory: null,
    hardwareConcurrency: null,
    prefersReducedData: false,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prefersReducedData = window.matchMedia("(prefers-reduced-data: reduce)").matches;

    const nav = navigator as NavigatorWithDeviceMemory;
    const deviceMemory = nav.deviceMemory ?? null;
    const hasLowMemory = deviceMemory !== null && deviceMemory <= 4;

    const hardwareConcurrency = navigator.hardwareConcurrency ?? null;
    const hasFewCores = hardwareConcurrency !== null && hardwareConcurrency <= 4;

    let connectionSlow = false;
    const navConn = navigator as NavigatorWithConnection;
    if (navConn.connection) {
      const effectiveType = navConn.connection.effectiveType;
      const saveData = navConn.connection.saveData;
      connectionSlow =
        effectiveType === "slow-2g" ||
        effectiveType === "2g" ||
        effectiveType === "3g" ||
        saveData === true;
    }

    const isMobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
      (Boolean(navigator.maxTouchPoints) && navigator.maxTouchPoints > 2 && /MacIntel/.test(navigator.platform));

    // Only genuinely constrained devices count as low-end. A modern phone is
    // not one: downgrading every handset strips all motion from mobile.
    const isLowEnd =
      prefersReducedMotion ||
      connectionSlow ||
      (hasLowMemory && hasFewCores) ||
      (isMobile && (hasLowMemory || hasFewCores));

    setCapabilities({
      isLowEnd,
      prefersReducedMotion,
      hasLowMemory,
      hasFewCores,
      connectionSlow,
      isMobile,
      deviceMemory,
      hardwareConcurrency,
      prefersReducedData,
    });
  }, []);

  return capabilities;
}