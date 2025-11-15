import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Calendar, MapPin, Clock, Sparkles } from 'lucide-react';

interface MemoryDetail {
  id: string;
  title: string;
  date: string;
  location: string;
  fullStory: string[];
  highlights: string[];
  feeling: string;
  color: string;
  icon: string;
}

const memoryDetails: Record<string, MemoryDetail> = {
  'first-meeting': {
    id: 'first-meeting',
    title: 'First Meeting',
    date: 'A Day I Will Never Forget',
    location: 'The Beginning of Our Journey',
    fullStory: [
      "The first time we met was at our freshers’ party a day I thought would be just like any other. I never imagined that a single moment would mark the beginning of something so special, so unforgettable.",
      "I still remember asking you to dance with me. You smiled calm, composed, and so gentle and I could see the tiredness in your eyes after all the performances that day. Yet even in that brief moment, something about your presence felt different, comforting, and deeply genuine.",
      "From that very instant, my journey with you began one filled with warmth, understanding, and emotions I never expected to feel. You’ve been there through my smiles and silences, through every shade of my life.",
      "The first picture I ever took with you was on that very day the day our story quietly began. I never knew that one photograph would hold the start of a bond that would mean so much. 💫"
    ],
    highlights: [
      'The warmth of your first greeting',
      'The calmness in your tired eyes',
      'The first picture I took with you that day',
      'The beginning of countless memories'
    ],
    feeling: "From that very first day, I knew you were special. You made me feel like I belonged.",
    color: 'from-rose-400 to-pink-500',
    icon: '🤝'
  },
  'words-of-wisdom': {
    id: 'words-of-wisdom',
    title: 'Words of Wisdom',
    date: 'Lessons That Shaped Me',
    location: 'In Every Conversation',
    fullStory: [
      "Every conversation with you is a masterclass in life. You have this incredible ability to distill complex situations into simple, profound truths.",
      "I remember times when I was lost, confused about which path to take. You would sit with me, patiently listening to my concerns, and then offer guidance that always seemed to illuminate the way forward.",
      "Your wisdom isn't just theoretical it comes from lived experience, from battles fought and won, from failures that taught you resilience. When you share your insights, I'm not just hearing words; I'm receiving gifts of knowledge.",
      "You've taught me about integrity, hard work, compassion, and staying true to myself. These lessons have become the foundation upon which I build my life. Thank you, Keshu, for being my teacher."
    ],
    highlights: [
      'Guidance through difficult decisions',
      'Life lessons that stay with me forever',
      'Your patience in teaching me',
      'Wisdom born from experience'
    ],
    feeling: "Your words have been my compass, guiding me through life's uncertain waters.",
    color: 'from-amber-400 to-orange-500',
    icon: '💡'
  },
  'shared-laughter': {
    id: 'shared-laughter',
    title: 'Shared Laughter',
    date: 'Moments of Pure Joy',
    location: 'Wherever We Are Together',
    fullStory: [
      "They say laughter is the best medicine, and with you, every moment is filled with joy. Your sense of humor, your positive outlook on life it's contagious.",
      "I cherish those moments when we're just talking and suddenly burst into laughter over something silly. Those are the moments that make life beautiful.",
      "You've taught me not to take life too seriously, to find joy in the little things, to laugh at myself, and to appreciate the lighter side of life.",
      "Some of my happiest memories are simply us laughing together, sharing jokes, reminiscing about funny incidents. These moments are priceless, Kesh. Thank you for filling my life with laughter and light."
    ],
    highlights: [
      'Inside jokes only we understand',
      'Spontaneous moments of laughter',
      'Your infectious positive energy',
      'Joy in the simplest moments'
    ],
    feeling: "With you, even ordinary days become extraordinary. Your laughter lights up my world.",
    color: 'from-yellow-400 to-amber-500',
    icon: '😄'
  },
  'support-in-hard-times': {
    id: 'support-in-hard-times',
    title: 'Support in Hard Times',
    date: 'When I Needed You Most',
    location: 'My Safe Harbor',
    fullStory: [
      "Life has thrown challenges my way, and during my darkest hours, you've been my rock. When I felt like giving up, you gave me reasons to keep going.",
      "I remember calling you when I was overwhelmed, uncertain, scared. You didn't just offer empty platitudes. You listened, truly listened, and then helped me see the situation from a different perspective.",
      "Your support isn't just emotional you've shown up in tangible ways, offering help, guidance, and sometimes just your presence. That's what a father does, and that's exactly what you've been to me.",
      "You've taught me that it's okay to be vulnerable, that asking for help is a sign of strength, not weakness. Thank you for being my anchor in stormy seas, Keshu."
    ],
    highlights: [
      'Being there when I needed you most',
      'Your unwavering belief in me',
      'Helping me navigate difficult times',
      'Strength when I had none'
    ],
    feeling: "You've been my shield and my strength. I don't know where I'd be without your support.",
    color: 'from-blue-400 to-cyan-500',
    icon: '🛡️'
  },
  'celebrations-together': {
    id: 'celebrations-together',
    title: 'Celebrations Together',
    date: 'Every Milestone, Every Joy',
    location: 'Shared Happiness',
    fullStory: [
      "Every achievement in my life feels more special because I get to share it with you. You celebrate my victories as if they were your own.",
      "I remember when I accomplished something I'd worked hard for, and your face lit up with pride. In that moment, I felt what it's like to have a father who's genuinely proud of you.",
      "You don't just celebrate the big moments you notice and appreciate the small wins too. That attention, that care, it means everything to me.",
      "Whether it's a personal milestone, a professional achievement, or just a good day, you're always there to celebrate with me. Thank you for multiplying my joy, Kesh."
    ],
    highlights: [
      'Your pride in my achievements',
      'Celebrating both big and small wins',
      'Making every moment special',
      'Shared joy and happiness'
    ],
    feeling: "You've taught me that success is sweeter when shared with someone who truly cares.",
    color: 'from-emerald-400 to-teal-500',
    icon: '🎉'
  },
  'life-lessons': {
    id: 'life-lessons',
    title: 'Life Lessons',
    date: 'Learning by Your Example',
    location: 'Every Day With You',
    fullStory: [
      "You've taught me more through your actions than words ever could. The way you live your life is a lesson in itself.",
      "I've watched how you treat people with respect, how you handle adversity with grace, how you remain humble despite your accomplishments. These aren't just lessons they're a blueprint for living a meaningful life.",
      "You've shown me what it means to be a good person, a reliable friend, a loving family member. You lead by example, and that's the most powerful form of teaching.",
      "Every day I spend with you, I learn something new. Every second I spend with you is very much valuable to me. Thank you for showing me the way."
    ],
    highlights: [
      'Leading by example',
      'Teaching through actions',
      'Being my role model',
      'Inspiring me to be better'
    ],
    feeling: "You've shown me not just how to succeed, but how to live with integrity and purpose.",
    color: 'from-violet-400 to-purple-500',
    icon: '📚'
  }
};

function MemoryDetailPage() {
  const { memoryId } = useParams<{ memoryId: string }>();
  const memory = memoryId ? memoryDetails[memoryId] : null;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setTimeout(() => setIsVisible(true), 100);
  }, [memoryId]);

  if (!memory) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center pt-24">
        <div className="text-center">
          <p className="text-2xl text-gray-700 mb-6">Memory not found</p>
          <Link to="/" className="text-orange-600 hover:text-orange-700 underline">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <div className={`transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="max-w-5xl mx-auto px-4 py-12 pt-24">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-orange-700 hover:text-orange-800 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-semibold">Back to Home</span>
          </Link>

          <div className={`bg-gradient-to-br ${memory.color} rounded-3xl p-2 mb-8 shadow-2xl`}>
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="text-8xl mb-6 animate-bounce">{memory.icon}</div>
                <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
                  {memory.title}
                </h1>
                <div className="flex flex-wrap justify-center gap-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-orange-600" />
                    <span>{memory.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-orange-600" />
                    <span>{memory.location}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-8 mb-12">
                {/* story and highlights remain */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-6 h-6 text-orange-600" />
                    <h2 className="text-3xl font-bold text-gray-800">The Story</h2>
                  </div>
                  <div className="space-y-4">
                    {memory.fullStory.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-lg text-gray-700 leading-relaxed animate-fade-in-up"
                        style={{ animationDelay: `${index * 0.2}s` }}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                <div className={`bg-gradient-to-r ${memory.color} p-8 rounded-2xl shadow-lg`}>
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-6 h-6 text-white" />
                    <h2 className="text-3xl font-bold text-white">Special Moments</h2>
                  </div>
                  <ul className="space-y-3">
                    {memory.highlights.map((highlight, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-white text-lg animate-fade-in-up"
                        style={{ animationDelay: `${0.8 + index * 0.1}s` }}
                      >
                        <Heart className="w-5 h-5 mt-1 flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-orange-50 border-l-4 border-orange-600 p-8 rounded-r-2xl">
                  <p className="text-xl text-gray-700 italic leading-relaxed">
                    "{memory.feeling}"
                  </p>
                </div>
              </div>

              <div className="text-center pt-8 border-t border-gray-200">
                <div className="flex justify-center gap-2 mb-4">
                  {[...Array(7)].map((_, i) => (
                    <Heart
                      key={i}
                      className="w-6 h-6 text-red-500 animate-pulse"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
                <p className="text-2xl font-semibold text-orange-700 mb-4">
                  Thank you for this memory, Kesh
                </p>
                <Link
                  to="/"
                  className="inline-block bg-gradient-to-r from-orange-600 to-amber-600 text-white px-8 py-3 rounded-full font-semibold hover:from-orange-700 hover:to-amber-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  Explore More Memories
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MemoryDetailPage;
