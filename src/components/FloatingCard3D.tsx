import { useState } from 'react';
import { Heart, Star, Lightbulb, Shield, Smile, Zap } from 'lucide-react';

interface Card {
  icon: typeof Heart;
  title: string;
  message: string;
  color: string;
  gradient: string;
}

const cards: Card[] = [
  {
    icon: Heart,
    title: "A Father's Love",
    message: "You've shown me the warmth of a father's guidance and unconditional support. Your presence in my life is a gift I treasure every single day.",
    color: 'text-red-600',
    gradient: 'from-red-50 to-pink-50',
  },
  {
    icon: Lightbulb,
    title: 'Wisdom & Guidance',
    message: "Your wisdom has lit up my darkest paths. Every piece of advice, every word of encouragement has shaped who I am today. Thank you, Keshu.",
    color: 'text-amber-600',
    gradient: 'from-amber-50 to-yellow-50',
  },
  {
    icon: Shield,
    title: 'My Protector',
    message: "You've always been my shield, protecting me from storms and standing by me through every challenge. Your strength gives me courage.",
    color: 'text-orange-600',
    gradient: 'from-orange-50 to-amber-50',
  },
  {
    icon: Smile,
    title: 'Joy & Laughter',
    message: "Your smile brightens my days. The laughter we share, the memories we create these are treasures that no money can buy.",
    color: 'text-emerald-600',
    gradient: 'from-emerald-50 to-teal-50',
  },
  {
    icon: Star,
    title: 'My Guiding Star',
    message: "In the vast sky of life, you're my North Star. You show me the way, inspire me to dream bigger, and believe in myself.",
    color: 'text-blue-600',
    gradient: 'from-blue-50 to-cyan-50',
  },
  {
    icon: Zap,
    title: 'Endless Energy',
    message: "Your enthusiasm for life is contagious. You've taught me to live fully, love deeply, and never give up on my dreams.",
    color: 'text-violet-600',
    gradient: 'from-violet-50 to-purple-50',
  },
];

function FloatingCard3D() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const isHovered = hoveredIndex === index;

        return (
          <div
            key={index}
            className="relative group perspective-1000"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div
              className={`relative bg-gradient-to-br ${card.gradient} rounded-2xl p-8 shadow-xl transition-all duration-500 transform-gpu
                ${isHovered ? 'scale-105 shadow-2xl rotate-y-12' : 'hover:scale-102'}
                border-2 border-white/50 backdrop-blur-sm`}
              style={{
                transformStyle: 'preserve-3d',
                transform: isHovered ? 'rotateY(8deg) rotateX(5deg)' : 'rotateY(0deg) rotateX(0deg)',
              }}
            >
              {/* Floating icon */}
              <div
                className={`mb-6 inline-block p-4 bg-white rounded-full shadow-lg transition-transform duration-500
                  ${isHovered ? 'translate-z-20 scale-110' : ''}`}
                style={{
                  transform: isHovered ? 'translateZ(30px) scale(1.1)' : 'translateZ(0px)',
                }}
              >
                <Icon className={`w-8 h-8 ${card.color}`} />
              </div>

              {/* Title */}
              <h3 className={`text-2xl font-bold mb-4 ${card.color} transition-transform duration-500`}
                style={{
                  transform: isHovered ? 'translateZ(20px)' : 'translateZ(0px)',
                }}
              >
                {card.title}
              </h3>

              {/* Message */}
              <p className="text-gray-700 leading-relaxed transition-transform duration-500"
                style={{
                  transform: isHovered ? 'translateZ(10px)' : 'translateZ(0px)',
                }}
              >
                {card.message}
              </p>

              {/* Decorative corner */}
              <div className={`absolute top-3 right-3 w-3 h-3 ${card.color} rounded-full animate-pulse`} />
              <div className={`absolute bottom-3 left-3 w-2 h-2 ${card.color} rounded-full animate-pulse`} style={{ animationDelay: '0.5s' }} />
            </div>

            {/* Shadow effect */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${card.gradient} rounded-2xl blur-xl opacity-0 transition-opacity duration-500
                ${isHovered ? 'opacity-30' : ''}`}
              style={{ transform: 'translateZ(-50px)', zIndex: -1 }}
            />
          </div>
        );
      })}
    </div>
  );
}

export default FloatingCard3D;
