import React from 'react'
import { Award, BarChart2, Link, Play, Trash2 } from 'lucide-react'
import moment from 'moment'


const QuizCard = ({ quiz, onDelete }) => {
    
    return (
        <div className='group relative bg-white/80 backdrop-blur-xl border-2 border-slate-200 hover:border-emerald-300 rounded-2xl p-4 transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/10  flex flex-col justify-between'>
            <button
                onClick={(e) => {
                    e.stopPropagation()
                    onDelete(quiz)
                }}
                className='absolute top-4  right-4  p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100 '
            >

                <Trash2 strokeWidth={2}  className='w-4 h-4'/>
            </button>
            <div className='space-y-4'>
                <div className='inline-flex items-center gap-1.5 py-1 rounded-lg text-xs  font-semibold'>
                    <div className='flex items-center gap-1.5 bg-emerald-50 border border-emerald-200  rounded-lg  px-3 py-1'>
                        <Award strokeWidth={2} className='w-3.5 h-3.5 text-emerald-600  ' />
                        <span className='text-emerald-700'>
                            Score: {quiz?.score}
                        </span>
                    </div>

                </div>

                <div>
                    <h3
    className='text-base font-semibold text-slate-900 mb-1 line-clamp-2'  
title={quiz?.title}
                    >
                        {quiz?.title || `Quiz-${moment(quiz.creadtedAt).format("MMM D, YYYY")}`}

                    </h3>
                    <p>
                        Created on: {moment(quiz?.createdAt).format("MMM D, YYYY")}

                    </p>
                </div>

                <div>
                    <div>
                        <span>
                            {quiz?.questions?.length}
                            {quiz?.questions?.length === 1 ? " question" : " questions"}

                        </span>
                    </div>
                </div>

            </div>

            <div>
                {quiz?.userAnswers?.length > 0 ? 
                    (<Link href={`/quiz/${quiz?._id}/results`}>
                        <button>
                            <BarChart2 strokeWidth={2.5} />
                            View Results
                        </button>
                    </Link>)
                    :(
                        <Link href={`/quiz/${quiz?._id}`}>
                            <button>
                                <span>

                                <Play strokeWidth={2.5} />
                                Start Quiz
                                </span>
                                <div />
                            </button>
                        </Link>
                    )

            }
            </div>
        </div>
    )
}

export default QuizCard
