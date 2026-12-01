'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import Image from 'next/image';
import { gsap } from 'gsap';

type PressReleaseGalleryImage = {
  id: string;
  src: string;
  alt: string;
};

type PressReleaseMobileGalleryProps = {
  images: PressReleaseGalleryImage[];
};

type PointerKind = 'mouse' | 'touch' | 'pen';

const GAP_PX = 12;
const AUTOPLAY_DELAY = 5000;
const GALLERY_HEIGHT = 563;

export default function PressReleaseMobileGallery({
  images,
}: PressReleaseMobileGalleryProps) {
  const [index, setIndex] = useState(0);
  const activeIndexRef = useRef(index);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideWidthRef = useRef(0);
  const touchStartX = useRef(0);
  const dragDelta = useRef(0);
  const isDragging = useRef(false);
  const activePointerId = useRef<number | null>(null);
  const lastMove = useRef({ x: 0, t: 0 });
  const velocity = useRef(0);
  const pointerKind = useRef<PointerKind>('touch');
  const autoplayRef = useRef<number | null>(null);
  const resumeTimeoutRef = useRef<number | null>(null);
  const animateToRef = useRef<
    ((direction: 'next' | 'prev', afterComplete?: () => void) => void) | null
  >(null);

  const indicesToRender = useMemo(() => {
    const total = images.length;
    if (total < 2) return images.map((_, imageIndex) => imageIndex);
    return [
      (index - 1 + total) % total,
      index,
      (index + 1) % total,
      (index + 2) % total,
    ];
  }, [images.length, index]);

  const getBaseX = useCallback(
    () => -(slideWidthRef.current + GAP_PX),
    [],
  );

  const stopAutoplay = useCallback(() => {
    if (autoplayRef.current !== null) {
      window.clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  }, []);

  const finishTransition = useCallback(() => {
    if (!trackRef.current) return;
    gsap.set(trackRef.current, { x: getBaseX() });
    dragDelta.current = 0;
    isDragging.current = false;
  }, [getBaseX]);

  const animateTo = useCallback(
    (direction: 'next' | 'prev', afterComplete?: () => void) => {
      const track = trackRef.current;
      const slideWidth = slideWidthRef.current;
      if (!track || !slideWidth || images.length < 2) return;

      const step = slideWidth + GAP_PX;
      const target = getBaseX() + (direction === 'next' ? -step : step);

      gsap.killTweensOf(track);
      gsap.to(track, {
        x: target,
        duration: 0.38,
        ease: 'power3.out',
        overwrite: true,
        onComplete: () => {
          const nextIndex =
            direction === 'next'
              ? (activeIndexRef.current + 1) % images.length
              : (activeIndexRef.current - 1 + images.length) % images.length;
          flushSync(() => {
            activeIndexRef.current = nextIndex;
            setIndex(nextIndex);
          });
          finishTransition();
          afterComplete?.();
        },
      });
    },
    [finishTransition, getBaseX, images.length],
  );

  useEffect(() => {
    animateToRef.current = animateTo;
  }, [animateTo]);

  const startAutoplay = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stopAutoplay();
    autoplayRef.current = window.setInterval(() => {
      animateToRef.current?.('next');
    }, AUTOPLAY_DELAY);
  }, [stopAutoplay]);

  const resetAutoplayTimer = useCallback(() => {
    stopAutoplay();
    if (resumeTimeoutRef.current !== null) {
      window.clearTimeout(resumeTimeoutRef.current);
    }
    resumeTimeoutRef.current = window.setTimeout(startAutoplay, AUTOPLAY_DELAY);
  }, [startAutoplay, stopAutoplay]);

  useEffect(() => {
    startAutoplay();
    return () => {
      stopAutoplay();
      if (resumeTimeoutRef.current !== null) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, [startAutoplay, stopAutoplay]);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const updateWidth = () => {
      slideWidthRef.current = wrapper.offsetWidth * 0.93;
      if (trackRef.current && !isDragging.current) {
        gsap.set(trackRef.current, { x: getBaseX() });
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [getBaseX]);

  const rubberBand = (value: number, limit: number, resistance: number) => {
    const abs = Math.abs(value);
    if (abs <= limit) return value;
    return Math.sign(value) * (limit + (abs - limit) * resistance);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track || !slideWidthRef.current) return;

    stopAutoplay();
    isDragging.current = true;
    activePointerId.current = event.pointerId;
    pointerKind.current = event.pointerType as PointerKind;
    touchStartX.current = event.clientX;
    dragDelta.current = 0;
    lastMove.current = { x: event.clientX, t: performance.now() };
    velocity.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);

    if (resumeTimeoutRef.current !== null) {
      window.clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const slideWidth = slideWidthRef.current;
    if (
      !isDragging.current ||
      !track ||
      !slideWidth ||
      activePointerId.current !== event.pointerId
    ) {
      return;
    }

    const rawDelta = event.clientX - touchStartX.current;
    const isTouch = pointerKind.current === 'touch';
    const limit = slideWidth * (isTouch ? 0.72 : 0.38);
    const resistance = isTouch ? 0.18 : 0.28;
    const follow = isTouch ? 1 : 0.98;
    const eased = rubberBand(rawDelta, limit, resistance) * follow;
    const now = performance.now();
    const dt = Math.max(now - lastMove.current.t, 1);

    velocity.current = (event.clientX - lastMove.current.x) / dt;
    lastMove.current = { x: event.clientX, t: now };
    dragDelta.current = eased;

    gsap.set(track, { x: getBaseX() + eased, overwrite: true });
  };

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerId.current !== event.pointerId) return;
    const track = trackRef.current;
    const slideWidth = slideWidthRef.current;
    if (!track || !slideWidth || !isDragging.current) return;

    isDragging.current = false;
    activePointerId.current = null;
    const isTouch = pointerKind.current === 'touch';
    const swipeRatio = isTouch ? 0.12 : 0.24;
    const velocityThreshold = isTouch ? 0.22 : 0.45;
    const shouldSnap =
      Math.abs(dragDelta.current) > slideWidth * swipeRatio ||
      Math.abs(velocity.current) > velocityThreshold;

    if (!shouldSnap) {
      gsap.to(track, {
        x: getBaseX(),
        duration: 0.25,
        ease: 'power3.out',
        overwrite: true,
        onComplete: () => {
          dragDelta.current = 0;
          resetAutoplayTimer();
        },
      });
      return;
    }

    animateToRef.current?.(
      dragDelta.current < 0 ? 'next' : 'prev',
      resetAutoplayTimer,
    );
  };

  const onPointerCancel = (event: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerId.current !== event.pointerId) return;
    finishDrag(event);
  };

  if (images.length === 0) return null;

  return (
    <div className="relative z-20 mt-8 px-5">
      <div
        ref={wrapperRef}
        className="mx-auto max-w-160 overflow-hidden touch-pan-y select-none"
        style={{ touchAction: 'pan-y' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={onPointerCancel}
        role="region"
        aria-label="Golden Bloom Gin press release photo gallery"
        aria-roledescription="carousel"
      >
        <div ref={trackRef} className="flex w-full gap-3 will-change-transform">
          {indicesToRender.map((imageIndex, slidePosition) => {
            const image = images[imageIndex];
            return (
              <div
                key={`${image.id}-${slidePosition}`}
                className="relative h-[563px] w-[93%] shrink-0 overflow-hidden"
                role="group"
                aria-roledescription="slide"
                aria-label={`Photo ${imageIndex + 1} of ${images.length}: ${image.alt}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={391}
                  height={GALLERY_HEIGHT}
                  sizes="86vw"
                  className="h-full w-full object-cover object-center"
                  priority={slidePosition === 1}
                  draggable={false}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
