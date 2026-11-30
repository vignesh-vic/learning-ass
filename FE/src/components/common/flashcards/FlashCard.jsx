import { Star, RotateCcw } from 'lucide-react'
import React, { useState } from 'react'


const FlashCard = ({ flashcard, onToggleStar }) => {
console.log({flashcard});

  const [isFlipped, setIsFlipped] = useState(false)

  const handleFlip = () => {
    setIsFlipped(!isFlipped)
  }


  return (
    <div className='relative w-full h-72' style={{ perspective: "1000px" }}>
      <div
        className={`relative w-full h-full transition-transform duration-500 transform-gpu cursor-pointer`}
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
        }}
        onClick={handleFlip}
      >

        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",


          }}
        >

          <div>
            <div className='bg-slate-100  text-[10px] text-slate-600 rounded px-4 py-1 uppercase'>
              {flashcard?.difficulty}/
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onToggleStar(flashcard?._id)
              }}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 ${flashcard?.isStarred ? 'bg-linear-to-br from-amber-400 to-yellow-500 text-white shadow-lg shadow-amber-500/25' : 'bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-amber-500 '}`}
            >

              <Star

                className=''
                strokeWidth={2}
                fill={flashcard?.isStarred ? "currentColor" : "none"}

              />

            </button>
          </div>

          <div>
            <p>
              {flashcard?.question}
            </p>
          </div>

          <div>
            <RotateCcw className='' strokeWidth={2} />
            <span>
              Click to reveal answer
            </span>
          </div>

        </div>

      </div>
    </div>
  )
}

export default FlashCard
