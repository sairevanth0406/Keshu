import { useEffect, useState } from 'react';

interface Confetti {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
  emoji?: string;
}

function ConfettiEffect() {
  const [confetti, setConfetti] = useState<Confetti[]>([]);

  useEffect(() => {
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#00d2d3'];
    const emojis = ['🎂', '🎉', '🎈', '🎁', '✨', '🎊', '💝'];

    const confettiArray: Confetti[] = [];
    for (let i = 0; i < 50; i++) {
      confettiArray.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 3 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        emoji: Math.random() > 0.7 ? emojis[Math.floor(Math.random() * emojis.length)] : undefined,
      });
    }
    setConfetti(confettiArray);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute -top-10 animate-confetti-fall"
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        >
          {piece.emoji ? (
            <span className="text-2xl animate-spin-slow">{piece.emoji}</span>
          ) : (
            <div
              className="w-3 h-3 rounded-sm animate-spin-slow"
              style={{ backgroundColor: piece.color }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default ConfettiEffect;
