import { Shield, Award, Clock, ThumbsUp } from 'lucide-react';

const items = [
  { icon: Shield, text: 'Fully Insured & Licensed' },
  { icon: Award, text: '5-Star Rated Service' },
  { icon: Clock, text: 'Fast Response Times' },
  { icon: ThumbsUp, text: '100% Satisfaction Guarantee' },
];

export default function TrustBar() {
  return (
    <div className="bg-brand-blue py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {items.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-white">
              <Icon size={16} className="text-blue-300 flex-shrink-0" />
              <span className="text-sm font-medium whitespace-nowrap">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
