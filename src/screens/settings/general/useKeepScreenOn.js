import { useEffect, useRef, useState } from "react";

export default function useKeepScreenOn(enabled) {
  const wakeLockRef = useRef(null);
  const [isSupported, setIsSupported] = useState(false);
  const [isActive, setIsActive] = useState(false);

  async function requestWakeLock() {
    if (!enabled) return;
    if (!("wakeLock" in navigator)) return;

    try {
      const sentinel = await navigator.wakeLock.request("screen");
      wakeLockRef.current = sentinel;
      setIsActive(true);

      sentinel.addEventListener("release", () => {
        wakeLockRef.current = null;
        setIsActive(false);
      });
    } catch (error) {
      console.warn("Failed to acquire wake lock:", error);
      setIsActive(false);
    }
  }

  async function releaseWakeLock() {
    try {
      if (wakeLockRef.current) {
        await wakeLockRef.current.release();
      }
    } catch (error) {
      console.warn("Failed to release wake lock:", error);
    } finally {
      wakeLockRef.current = null;
      setIsActive(false);
    }
  }

  useEffect(() => {
    setIsSupported("wakeLock" in navigator);
  }, []);

  useEffect(() => {
    if (enabled) {
      requestWakeLock();
    } else {
      releaseWakeLock();
    }

    return () => {
      releaseWakeLock();
    };
  }, [enabled]);

  useEffect(() => {
    async function handleVisibilityChange() {
      if (
        enabled &&
        document.visibilityState === "visible" &&
        !wakeLockRef.current
      ) {
        await requestWakeLock();
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [enabled]);

  return { isSupported, isActive };
}