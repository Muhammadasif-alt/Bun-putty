'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './page.module.css';

export default function HeroVideo() {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const media = video.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');

    function applyPreference() {
      if (preference.matches) {
        media.pause();
      } else {
        media.play().catch(() => {});
      }
    }

    applyPreference();
    preference.addEventListener('change', applyPreference);
    return () => preference.removeEventListener('change', applyPreference);
  }, []);

  function togglePlayback() {
    if (video.current.paused) {
      video.current.play().catch(() => {});
    } else {
      video.current.pause();
    }
  }

  return (
    <>
      <video
        ref={video}
        className={styles.video}
        src="/images/Loop-WEB_2880x1620_10s.mp4"
        poster="/images/bg-image-1.png"
        aria-hidden="true"
        muted
        loop
        playsInline
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className={styles.playback} onClick={togglePlayback}>
        {playing ? 'Pause video' : 'Play video'}
      </button>
    </>
  );
}
