import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react'
import quizService from '../../services/quizService'
import PageHeader from '../../components/common/PageHeader'
import toast from 'react-hot-toast'
import Button from '../../components/common/Button'
import Spinner from '../../components/common/Spinner'


const QuizTake = () => {

  const { quizId } = useParams()
  console.log({ quizId });

  const navigate = useNavigate()
  const [quiz, setQuiz] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [submitting, setSubmitting] = useState(false)


  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await quizService.getQuizById(quizId)
        setQuiz(res?.data)
        setLoading(false)
      } catch (error) {
        toast.error('Failed to fetch quiz ')
        console.error(error)
      }
    }

    fetchQuiz()
  }, [quizId])

  const handleOptionChange = (questionId, optionIndex) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }))
  }
  const handleNextQuestion = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    }
  }
  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
    }
  }

  const handleSubmitQuiz = () => {

  }

  if (loading) {
    return (
      <div>
        <Spinner />
      </div>

    )
  }

  if (!quiz || quiz.questions.length === 0) {
    return (
      <div className='flex items-center justify-center min-h-[60hv]'>
        <div className='text-center'>
          <p className='text-slate-600 text-lg'>
            Quiz not found or has no questions
          </p>
        </div>
      </div>

    )
  }

  const currentQuestion = quiz.questions[currentQuestionIndex]
  const isAnswered = selectedAnswers.hasOwnProperty(currentQuestion?._id)
  const answerredCount = Object.keys(selectedAnswers).length;


  return (
    <div className='max-w-4xl mx-auto'>
      <PageHeader title={quiz.title || 'Take Quiz'} />

      <div className='mb-6'>
        <div className='flex items-center justify-between  mb-2'>
          <span className='text-sm font-semibold text-slate-700'>
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </span>
          <span className='text-sm font-medium text-slate-500 '>
            {answerredCount} answered
          </span>
        </div>
        <div className='relative h-2 bg-slate-200 rounded-full  overflow-hidden'>
          <div
            className='absolute inset-y-0 left-0 bg-linear-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500 ease-out'
            style={{ width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
          />

        </div>
      </div>
    
      <div className='bg-white/80 backdrop-blur-xl border-2 border-slate-200  rounded-2xl shadow-xl  shadow-slate-200/50 p-6 mb-8'>
        <div className='inline-flex  items-center gap-2 px-4 py-2 bg-linear-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl mb-6'>
          <div className='w-2 h-2 bg-emerald-500 rounded-full  animate-pulse'/>
          <span className='text-sm  font-semibold text-slate-900  leading-relaxed'>
            Question {currentQuestionIndex +1}
          </span>
        </div>
        <h3 className="text-sm font-semibold text-slate-900 leading-relaxed text-left w-full break-words">
            {currentQuestion.question}
          </h3>
      </div>

    </div>
  )
}

export default QuizTake
