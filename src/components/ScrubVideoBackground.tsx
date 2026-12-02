import { useEffect, useRef } from 'react';
import { getAssetUrl } from '../utils/assets';

const VIDEO_URL = getAssetUrl(
  '/assets/aistudio/kling_20261126_VIDEO_animate_515_0__4__4bea7626.mp4',
);
const SENSITIVITY = 0.8;

export function ScrubVideoBackground({ className = '' }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);
  const hasPendingSeekRef = useRef<boolean>(false);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        prevXRef.current = event.clientX;
        return;
      }

      if (prevXRef.current === null) {
        prevXRef.current = event.clientX;
        return;
      }

      const delta = event.clientX - prevXRef.current;
      prevXRef.current = event.clientX;
      if (delta === 0) return;

      const offset = (delta / window.innerWidth) * SENSITIVITY * video.duration;
      const clampedTarget = Math.min(
        Math.max(targetTimeRef.current + offset, 0),
        video.duration,
      );
      targetTimeRef.current = clampedTarget;

      if (isSeekingRef.current) {
        hasPendingSeekRef.current = true;
        return;
      }

      if (Math.abs(video.currentTime - clampedTarget) < 0.001) {
        return;
      }

      isSeekingRef.current = true;
      hasPendingSeekRef.current = false;
      video.currentTime = clampedTarget;
    };

    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        prevXRef.current = touch.clientX;
        return;
      }
      if (prevXRef.current === null) {
        prevXRef.current = touch.clientX;
        return;
      }
      const delta = touch.clientX - prevXRef.current;
      prevXRef.current = touch.clientX;
      if (delta === 0) return;
      const offset = (delta / window.innerWidth) * SENSITIVITY * video.duration;
      const clampedTarget = Math.min(
        Math.max(targetTimeRef.current + offset, 0),
        video.duration,
      );
      targetTimeRef.current = clampedTarget;
      if (isSeekingRef.current) {
        hasPendingSeekRef.current = true;
        return;
      }
      if (Math.abs(video.currentTime - clampedTarget) < 0.001) return;
      isSeekingRef.current = true;
      hasPendingSeekRef.current = false;
      video.currentTime = clampedTarget;
    };

    const handleTouchEnd = () => {
      prevXRef.current = null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  const handleSeeked = () => {
    const video = videoRef.current;
    if (!video) {
      isSeekingRef.current = false;
      hasPendingSeekRef.current = false;
      return;
    }

    if (
      hasPendingSeekRef.current &&
      Math.abs(video.currentTime - targetTimeRef.current) > 0.005
    ) {
      hasPendingSeekRef.current = false;
      video.currentTime = targetTimeRef.current;
    } else {
      isSeekingRef.current = false;
      hasPendingSeekRef.current = false;
    }
  };

  return (
    <video
      ref={videoRef}
      src={VIDEO_URL}
      muted
      playsInline
      preload="auto"
      onSeeked={handleSeeked}
      aria-hidden="true"
      className={
        className ||
        "w-full h-full object-cover object-[70%_20%] sm:object-[70%_center] lg:absolute lg:inset-y-0 lg:left-[44%] lg:w-[56%] lg:z-0 lg:object-cover lg:object-center lg:rounded-none lg:border-none lg:shadow-none lg:[mask-image:linear-gradient(to_right,transparent,black_20%)]"
      }
    />
  );
}
