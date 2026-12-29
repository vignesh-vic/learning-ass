import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import quizService from '../../services/quizService'
import PageHeader from '../../components/common/PageHeader'
import Spinner from '../../components/common/Spinner'
import toast from 'react-hot-toast'
import { ArrowLeft, CheckCircle2, XCircle, Trophy, Target, BookOpen } from 'lucide-react'

const QuizResultPage = () => {
    const { quizId } = useParams()

    const [results, setResults] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const data = await quizService.getQuizResults(quizId)
                setResults(data)
            } catch (error) {
                toast.error('Failed to fetch quiz results')
                console.error(error)
            } finally {
                setLoading(false)
            }
        }
        fetchResults()
    }, [quizId])

    if (loading) {
        return (
            <div className='flex items-center justify-center min-h-[60vh]'>
                <Spinner />
            </div>

        )
    }

    if (!results || !results.data) {
        return (
            <div className='flex items-center justify-center min-h-[60vh]'>
                <div className='text-center'>
                    <p className='text-slate-600 text-lg'>
                        Quiz results not found.
                    </p>
                </div>
            </div>

        )
    }

    const { data: { quiz, results: detailResults } } = results

    const score = quiz?.score
    const totalQuestions = detailResults?.length
    const correctAnswers = detailResults?.filter(r => r.isCorrect)?.length
    const incorrectAnswers = totalQuestions - correctAnswers

    const getScoreColor = (score) => {
        if (score >= 80) return 'from-emerald-500 to-teal-500'
        if (score >= 60) return 'from-amber-500 to-orange-500'
        return 'from-rose-500 to-red-500'
    }

    const getScoreMessage = () => {
        if (score >= 90) return 'Outstanding!'
        if (score >= 80) return 'Great job!'
        if (score >= 70) return 'Good work!'
        if (score >= 60) return 'Not Bad!'

        return 'Keep practicing'

    }

    return (
        <div className='max-w-5xl mx-auto'>
            <div>
                <Link
                    to={`/documents/${quiz?.document._id}`}
                    className=''

                >
                    <ArrowLeft className='' strokeWidth={2} />
                    Back to Document
                </Link>
            </div>

            <PageHeader title={`${quiz.title || 'Quiz'} Results`} />


            <div className='bg-white/80  backdrop-blur-xl border-2 border-slate-200 rounded-2xl shadow-xl shadow-slate-200/50  p-8 mb-8'>
                <div className='text-center space-y-6'>
                    <div className='inline-flex items-center justify-center w-15 h-15 bg-linear-to-br from-emerald-200 to-teal-100 shadow-lg rounded-xl shadow-emerald-50/25'>
                        <Trophy className='w-7 h-7 text-emerald-600' strokeWidth={2} />
                    </div>
                    <div>
                        <p className='text-sm font-semibold text-slate-600  uppercase tracking-wide mb-2 '>
                            Your Score
                        </p>
                        <div className={`inline-block text-5xl font-bold bg-linear-to-r ${getScoreColor(score)}  bg-clip-text text-transparent mb-2`}>
                            {score}%
                        </div>
                        <p className='text-lg font-medium text-slate-700'>
                            {getScoreMessage(score)}
                        </p>
                    </div>

                    <div className='flex items-center justify-center gap-4 pt-4'>
                        <div className='flex  items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl'>
                            <Target strokeWidth={2} className=' w-4 h-4 text-slate-600 ' />
                            <span className=' text-sm font-semibold text-slate-700'>
                                {totalQuestions} Total
                            </span>
                        </div>
                        <div className='flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-xl'>
                            <CheckCircle2 strokeWidth={2} className='w-4 h-4 text-emerald-600' />
                            <span className='text-sm font-semibold text-emerald-700'>
                                {correctAnswers} Correct
                            </span>
                        </div>
                        <div className='flex  items-center gap-2 px-4 py-2 bg-rose-50 border border-rose-200  rounded-xl'>
                            <XCircle className='w-4 h-4 text-rose-600 ' strokeWidth={2} />

                            <span className='text-sm font-semibold text-rose-700'>
                                {incorrectAnswers} Incorrect
                            </span>
                        </div>
                    </div>

                </div>
            </div>

            <div>
                <div>
                    <BookOpen className='' strokeWidth={2} />
                    <h3>
                        Detailed Review
                    </h3>
                </div>
                {
                    detailResults.map((result, index) => {
                        const userAnswerIndex = result.options.findIndex(opt => opt === result.selectedAnswer)
                        const correctAnswerIndex = result.correctAnswer.startWith('0')
                            ?
                            parseInt(result.correctAnswer.substring(1)) - 1
                            :
                            result.options.findIndex(opt => opt === result.correctAnswer)
                        const isCorrect = result.isCorrect
                        return (
                            <div
                            key={index}
                            className=''
                            >
                                <div>
                                    <div>
                                        <div>
                                            <span>
                                                    Question {index+1}
                                            </span>
                                        </div>
                                    </div>
                                    <h4>
                                        {result.question}
                                    </h4>
                                </div>
                                <div
                                
                                className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${isCorrect
                                        ? 'bg-emerald-500 border-2 border-e-emerald-200'
                                        : 'bg-rose-50 border-2 border-rose-200'

                                }`}
                                >   
                                {isCorrect}

                                </div>
                            </div>
                        )
                    })
                }
            </div>

        </div>
    )
}

export default QuizResultPage
