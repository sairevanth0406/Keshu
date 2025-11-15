import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';

interface Memory {
  id: string;
  title: string;
  description: string;
  color: string;
  icon: string;
}

const memories: Memory[] = [
  {
    id: 'first-meeting',
    title: 'First Meeting',
    description: "The day we met, I knew you were special. No Reasons and No Questions the positive vibe you bring to me is something I never forget.",
    color: 'from-rose-400 to-pink-500',
    icon: '🤝',
  },
  {
    id: 'words-of-wisdom',
    title: 'Words of Wisdom',
    description: "Every conversation with you is a lesson. Your insights have guided me through life's toughest decisions.",
    color: 'from-amber-400 to-orange-500',
    icon: '💡',
  },
  {
    id: 'shared-laughter',
    title: 'Shared Laughter',
    description: "The countless moments of joy and laughter. Your humor and positive spirit light up every room.",
    color: 'from-yellow-400 to-amber-500',
    icon: '😄',
  },
  {
    id: 'support-in-hard-times',
    title: 'Support in Hard Times',
    description: "When I was down, you lifted me up. Your unwavering support has been my anchor in stormy seas.",
    color: 'from-blue-400 to-cyan-500',
    icon: '🛡️',
  },
  {
    id: 'celebrations-together',
    title: 'Celebrations Together',
    description: "Every achievement, every milestone you've been there celebrating with me like my own father would.",
    color: 'from-emerald-400 to-teal-500',
    icon: '🎉',
  },
  {
    id: 'life-lessons',
    title: 'Life Lessons',
    description: "You've taught me not just with words, but through your actions. You're the role model I always needed.",
    color: 'from-violet-400 to-purple-500',
    icon: '📚',
  },
];

function MemoryGallery() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const navigate = useNavigate();

  const handleMemoryClick = (memoryId: string) => {
    navigate(`/memory/${memoryId}`);
  };

  return (
    <div className="relative">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {memories.map((memory, index) => (
          <div
            key={memory.id}
            className="relative group cursor-pointer"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => handleMemoryClick(memory.id)}
          >
            <div
              className={`relative h-80 rounded-xl overflow-hidden shadow-xl transition-all duration-500 transform
                ${hoveredIndex === index ? 'scale-105 shadow-2xl' : 'hover:scale-102'}
                bg-gradient-to-br ${memory.color}`}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              <div className="absolute top-6 left-6 text-6xl opacity-80 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12">
                {memory.icon}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 transform transition-all duration-500 group-hover:translate-y-0">
                <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-2">
                  {memory.title}
                  <Heart className={`w-5 h-5 transition-all duration-500 ${hoveredIndex === index ? 'text-white scale-125 animate-pulse' : 'text-white/50'}`} />
                </h3>
                <p className={`text-white/90 leading-relaxed mb-4 transition-all duration-500 ${hoveredIndex === index ? 'opacity-100' : 'opacity-80'}`}>
                  {memory.description}
                </p>

                <div className={`flex items-center gap-2 text-white font-semibold transition-all duration-300 ${hoveredIndex === index ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                  <span>Read Full Story</span>
                  <ArrowRight className="w-5 h-5 animate-pulse" />
                </div>
              </div>

              <div
                className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000
                  ${hoveredIndex === index ? 'translate-x-full' : '-translate-x-full'}`}
              />
            </div>

            {hoveredIndex === index && (
              <>
                <Heart className="absolute -top-4 -right-4 w-6 h-6 text-red-500 animate-float-slow" />
                <Heart className="absolute -bottom-4 -left-4 w-5 h-5 text-pink-500 animate-float-slow" style={{ animationDelay: '0.5s' }} />
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MemoryGallery;
