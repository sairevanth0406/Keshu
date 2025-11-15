import { useEffect, useState } from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
}

function AnimatedText({ text, className = '', delay = 0 }: AnimatedTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentIndex < text.length) {
        setDisplayText(text.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }
    }, delay * 1000 + currentIndex * 50);

    return () => clearTimeout(timer);
  }, [currentIndex, text, delay]);

  return (
    <h1
      className={`${className} animate-fade-in`}
      style={{
        overflow: 'visible',
        lineHeight: '1.2em',
        display: 'inline-block',
        paddingBottom: '0.2em', // <— ensures “y” and “g” show fully
      }}
    >
      {displayText}
      {currentIndex < text.length && (
        <span
          className="animate-blink"
          style={{ display: 'inline-block', verticalAlign: 'baseline' }}
        >
          |
        </span>
      )}
    </h1>
  );
}

export default AnimatedText;
