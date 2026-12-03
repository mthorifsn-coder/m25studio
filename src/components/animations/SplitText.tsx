import { useRef, useEffect, useState } from 'react';
import { motion, animate } from 'motion/react';
import SplitType from 'split-type';

interface SplitTextProps {
  text: string;
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  splitBy?: 'lines' | 'words' | 'chars';
  delay?: number;
  duration?: number;
  ease?: number[];
  stagger?: number;
  from?: { opacity?: number; y?: number; x?: number; rotateX?: number; rotateY?: number };
  to?: { opacity?: number; y?: number; x?: number; rotateX?: number; rotateY?: number };
  onComplete?: () => void;
}

export function SplitText({
  text,
  tag: Tag = 'div',
  className = '',
  splitBy = 'lines',
  delay = 0,
  duration = 0.8,
  ease = [0.16, 1, 0.3, 1],
  stagger = 0.05,
  from = { opacity: 0, y: 30 },
  to = { opacity: 1, y: 0 },
  onComplete,
}: SplitTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState<SplitType | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (ref.current) {
      const splitInstance = new SplitType(ref.current, {
        types: splitBy === 'lines' ? 'lines' : splitBy === 'words' ? 'words,chars' : 'chars',
        lineClass: 'split-line',
        wordClass: 'split-word',
        charClass: 'split-char',
      });
      setSplit(splitInstance);

      return () => {
        splitInstance.revert();
      };
    }
  }, [text, splitBy]);

  useEffect(() => {
    if (!split || !isMounted || !ref.current) return;

    const elements = splitBy === 'lines'
      ? split.lines
      : splitBy === 'words'
        ? split.words
        : split.chars;

    if (!elements || elements.length === 0) {
      onComplete?.();
      return;
    }

    const animations = elements.map((el, i) =>
      animate(
        el,
        { ...from, ...to },
        {
          delay: delay + i * stagger,
          duration,
          ease: ease as any,
        }
      )
    );

    Promise.all(animations).then(() => onComplete?.());

    return () => {
      animations.forEach((a) => {
        if (a && typeof a.stop === 'function') a.stop();
      });
    };
  }, [split, splitBy, delay, duration, ease, stagger, from, to, onComplete, isMounted]);

  if (!isMounted) {
    return <Tag className={className} aria-hidden="true">{text}</Tag>;
  }

  return <Tag ref={ref} className={className} aria-hidden="true">{text}</Tag>;
}

interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: number[];
  direction?: 'left' | 'right' | 'top' | 'bottom';
}

export function MaskReveal({
  children,
  className = '',
  delay = 0,
  duration = 1,
  ease = [0.16, 1, 0.3, 1],
  direction = 'left',
}: MaskRevealProps) {
  const x = direction === 'left' || direction === 'right';
  const sign = direction === 'left' || direction === 'top' ? -1 : 1;
  const translateProp = x ? 'x' : 'y';

  return (
    <div className={`overflow-hidden ${className}`} style={{ overflow: 'hidden' }}>
      <motion.div
        initial={{ [translateProp]: `${sign * -100}%` }}
        animate={{ [translateProp]: '0%' }}
        transition={{ delay, duration, ease: ease as any }}
        style={{ transformOrigin: direction === 'left' || direction === 'top' ? '0% 50%' : '100% 50%' }}
      >
        {children}
      </motion.div>
    </div>
  );
}