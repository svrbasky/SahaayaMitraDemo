import FlipCard from '../../components/FlipCard'
import { digitalBalanceCards } from '../../data/mitraData'

export default function DigitalBalance() {
  return (
    <div className="px-4 py-2 space-y-4 fade-up">
      <div>
        <h2 className="text-lg font-bold text-gray-800">Digital Balance</h2>
        <p className="text-gray-500 text-sm">Flip a card to see what's really going on.</p>
      </div>

      <div className="space-y-3">
        {digitalBalanceCards.map((card) => (
          <div key={card.id} style={{ height: '200px' }}>
            <FlipCard
              height="h-full"
              front={
                <div className={`w-full h-full bg-gradient-to-br ${card.color} rounded-2xl p-5 flex flex-col justify-between`}>
                  <div className="text-4xl">{card.emoji}</div>
                  <div>
                    <div className="font-bold text-gray-800 text-base">{card.title}</div>
                    <div className="text-gray-600 text-sm mt-0.5">{card.subtitle}</div>
                  </div>
                </div>
              }
              back={
                <div className="w-full h-full bg-white rounded-2xl p-4 overflow-y-auto border border-stone-100 shadow-sm">
                  <p className="text-gray-600 text-xs leading-relaxed mb-3 italic">{card.description}</p>
                  <div className="space-y-1.5">
                    {card.tips.map((tip, j) => (
                      <div key={j} className="flex gap-2 items-start">
                        <div className="w-1 h-1 bg-gray-400 rounded-full mt-1.5 shrink-0" />
                        <p className="text-gray-700 text-xs leading-relaxed">{tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              }
            />
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-gray-400 pb-2">Tap any card to flip it.</p>
    </div>
  )
}
