'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Globe, Play, Pause, Volume2, VolumeX, ArrowRight, ChevronRight } from 'lucide-react';
import styles from './page.module.css';

// Inline SVGs for Brand Icons (removed in recent Lucide versions)
const InstagramIcon = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(30);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.5;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  };

  const handleProgressChange = (e) => {
    setProgress(parseFloat(e.target.value));
  };

  return (
    <div className={styles.container}>
      {/* Header / Navbar */}
      <header className={styles.header}>
        <div className={styles.logo}>
          ARAFA<span className={styles.logoDot}>.</span>
        </div>
        <a href="mailto:hello@arafa.ai" className={styles.contactBtn}>
          Let's Talk <ArrowRight size={14} />
        </a>
      </header>

      {/* Main Hero Layout */}
      <main className={styles.heroSection}>
        <div className={styles.gridContainer}>
          
          {/* Left Column: Name & Socials */}
          <div className={styles.leftCol}>
            <div className={styles.titleWrapper}>
              <h1 className={styles.name}>
                Arafa<span className={styles.nameDot}>.</span>
              </h1>
              <div className={styles.yellowLine}></div>
            </div>
            <div className={styles.socialList}>
              <a href="#" className={styles.socialIcon} aria-label="Website">
                <Globe size={18} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Instagram">
                <InstagramIcon size={18} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="LinkedIn">
                <LinkedinIcon size={18} />
              </a>
            </div>
          </div>

          {/* Center Column: Arched Image Frame */}
          <div className={styles.centerCol}>
            <div className={styles.imageFrameWrapper}>
              <div className={styles.imageGlow}></div>
              <div className={styles.imageFrame}>
                <Image
                  src="/images/arafa.jpg"
                  alt="Arafa - AI Content Creator"
                  fill
                  sizes="(max-width: 768px) 100vw, 35vw"
                  priority
                  className={styles.portraitImg}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Introduction */}
          <div className={styles.rightCol}>
            <div className={styles.introContent}>
              <div className={styles.sectionLabel}>— Introduction</div>
              <h2 className={styles.heading}>
                AI Content Creator & Website Builder, based in India.
              </h2>
              <p className={styles.description}>
                Transforming Ideas into AI-Powered Digital Experiences. I'm Arafa, an AI Content Creator passionate about helping businesses grow through AI-powered content, stunning websites, creative marketing, and high-converting digital strategies.
              </p>
              <a href="#" className={styles.storyLink}>
                My story <span className={styles.arrowIcon}><ArrowRight size={16} /></span>
              </a>
            </div>
          </div>

          {/* Carousel Next Button */}
          <div className={styles.carouselControl}>
            <button className={styles.slideNextBtn} aria-label="Next slide">
              <ChevronRight size={24} />
            </button>
          </div>

        </div>

        {/* Divider line */}
        <div className={styles.divider}></div>

        {/* Bottom Interactive Area */}
        <div className={styles.bottomBar}>
          
          {/* Media Player Controls (representing AI Video/Audio creation content) */}
          <div className={styles.playerContainer}>
            <button 
              onClick={handlePlayToggle} 
              className={`${styles.playerBtn} ${isPlaying ? styles.btnActive : ''}`}
              aria-label={isPlaying ? "Pause Demo Reel" : "Play Demo Reel"}
            >
              {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
            </button>
            
            <button 
              onClick={handleMuteToggle} 
              className={styles.playerBtn}
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>

            <div className={styles.progressWrapper}>
              <input 
                type="range" 
                min="0" 
                max="100" 
                step="0.1"
                value={progress} 
                onChange={handleProgressChange}
                className={styles.progressBar}
                style={{ '--progress-val': `${progress}%` }}
              />
              <span className={styles.mediaLabel}>DEMO_REEL_2026.mp4</span>
            </div>
          </div>

          {/* Footer Contact Info */}
          <div className={styles.footerContact}>
            <div className={styles.sectionLabel}>— Contact</div>
            <h3 className={styles.contactTitle}>Any Type Of Query & Discussion.</h3>
          </div>

          {/* Quote Block */}
          <div className={styles.quoteContainer}>
            <p className={styles.quoteText}>
              "Combining human creativity with AI technology to design the future of digital content."
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}
