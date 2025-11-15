import { Heart, Sparkles, Gift, Star } from 'lucide-react';

function WishesSection() {
  return (
    <div className="relative">
      {/* Main wish card */}
      <div className="relative bg-gradient-to-br from-white via-orange-50 to-amber-50 rounded-3xl p-12 md:p-16 shadow-2xl border-4 border-orange-200/50 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 bg-orange-300 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-amber-300 rounded-full blur-3xl" />
        </div>

        {/* Floating decorations */}
        <div className="absolute top-8 right-8 animate-bounce">
          <Gift className="w-12 h-12 text-orange-500" />
        </div>
        <div className="absolute bottom-8 left-8 animate-bounce" style={{ animationDelay: '0.5s' }}>
          <Star className="w-10 h-10 text-amber-500" />
        </div>

        <div className="relative z-10">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-6">
              <Sparkles className="w-8 h-8 text-orange-600 animate-pulse" />
              <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-700 to-amber-700 bg-clip-text text-transparent">
                My Wishes for You
              </h2>
              <Sparkles className="w-8 h-8 text-amber-600 animate-pulse" style={{ animationDelay: '0.3s' }} />
            </div>
            <div className="flex justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Heart
                  key={i}
                  className="w-5 h-5 text-red-500 animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>

          {/* Main message */}
          <div className="space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
            <p className="text-center font-semibold text-2xl text-orange-800 mb-8">
              Dear Kesh,
            </p>

            <p>
              On this special day, I want you to know just how much you mean to me. You're not just someone I know you're the father figure I never knew I needed. Your presence in my life has been a blessing beyond words.
            </p>

            <p>
              I wish you a year filled with abundant joy, perfect health, and endless happiness. May every dream you've ever held close to your heart come true. May success follow you in everything you do, and may peace surround you always.
            </p>

            <p>
              Thank you for being my guide, my protector, my mentor, and my friend. Thank you for the countless sacrifices, the patient teachings, and the unconditional love you've shown me. You've made me a better person simply by being in my life.
            </p>

            <p className="text-center font-bold text-2xl text-orange-800 mt-8">
              I love you, Keshu.
            </p>

            <div className="text-center mt-12 space-y-4">
              <p className="text-xl italic text-gray-600">
                "Some people make the world more special just by being in it."
              </p>
              <p className="text-lg text-gray-600">
                You are one of those rare souls.
              </p>
            </div>
          </div>

          {/* Bottom decoration */}
          <div className="mt-12 flex justify-center gap-3">
            {[...Array(9)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 animate-pulse"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Shadow glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-200/50 to-amber-200/50 rounded-3xl blur-2xl -z-10 scale-95" />
    </div>
  );
}

export default WishesSection;
