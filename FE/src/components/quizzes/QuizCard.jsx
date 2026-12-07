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
            >

                <Trash2 strokeWidth={2} />
            </button>
            <div>
                <div>
                    <div>
                        <Award strokeWidth={2} />
                        <span>
                            Score: {quiz?.score}
                        </span>
                    </div>

                </div>

                <div>
                    <h3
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
