import React from 'react'
import { Award, BarChart2, Link, Play, Trash2 } from 'lucide-react'
import moment from 'moment'
const QuizCard = ({ quiz, onDelete }) => {
    return (
        <div className=''>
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
                                Take Quiz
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
