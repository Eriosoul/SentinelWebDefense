import { useState, useEffect, useRef } from 'react';

interface DecryptTextProps {
  text: string;
  className?: string;
  delay?: number;
  scrambled?: boolean;
}

export default function DecryptText({ text, className = '', delay = 0, scrambled = false }: DecryptTextProps) {
  const [displayText, setDisplayText] = useState('');
  const chars = '0123456789XØΔ[]+-/%&@#ΣΠΩ';
  const intervalRef = useRef<any>(null);

  // Helper to generate a fully scrambled string matching the text length and spaces
  const getScrambledText = () => {
    return text
      .split('')
      .map((char) => {
        if (char === ' ') return ' ';
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join('');
  };

  const decrypt = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    
    let iteration = 0;
    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      if (iteration >= text.length) {
        clearInterval(intervalRef.current);
      }
      iteration += 1 / 3;
    }, 25);
  };

  useEffect(() => {
    if (scrambled) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setDisplayText(''); // Reset state to fallback, which bails out from re-render if already empty
    } else {
      const timer = setTimeout(() => {
        decrypt();
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [text, scrambled, delay]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Inline calculation for scrambled view avoids any state triggers, feedback loops, and creates a shifting matrix codes look
  const textToShow = scrambled ? getScrambledText() : (displayText || text);

  return (
    <span className={className} style={{ fontFamily: 'inherit' }}>
      {textToShow}
    </span>
  );
}
