import { useState, useEffect } from 'react';
import { Calendar, Clock } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isBirthday, setIsBirthday] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const currentYear = now.getFullYear();

      let birthdayThisYear = new Date(currentYear, 9, 22);

      if (now > birthdayThisYear) {
        birthdayThisYear = new Date(currentYear + 1, 9, 22);
      }

      const difference = birthdayThisYear.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
        setIsBirthday(false);
      } else {
        setIsBirthday(true);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  if (isBirthday) {
    return (
      <div className="bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 rounded-3xl p-8 shadow-2xl text-center animate-pulse">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Calendar className="w-8 h-8 text-white" />
          <h3 className="text-4xl font-bold text-white">It's Your Birthday!</h3>
        </div>
        <p className="text-2xl text-white font-semibold">Have an amazing day, Kesh! 🎉🎂</p>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl">
      <div className="flex items-center justify-center gap-3 mb-6">
        <Clock className="w-6 h-6 text-orange-600" />
        <h3 className="text-2xl font-bold text-gray-800">Countdown to Your Special Day</h3>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div
            key={unit}
            className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl p-4 text-center shadow-lg transform hover:scale-105 transition-transform"
          >
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              {value.toString().padStart(2, '0')}
            </div>
            <div className="text-sm md:text-base text-white/90 capitalize font-semibold">
              {unit}
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-gray-600 mt-6 text-lg">
        Can't wait to celebrate with you! 🎈
      </p>
    </div>
  );
}

export default CountdownTimer;
