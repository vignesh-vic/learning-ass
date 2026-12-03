import React, { useEffect, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'


import quizService from '../../services/quizService'
import aiService from '../../services/aiService'
import Spinner from '../common/Spinner'
import Button from '../common/Button'
import Modal from '../common/Modal'
import QuizCard from './QuizCard'

const QuizManager = ({ documentId }) => {

  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false)
  const [numQuestions, setNumQuestions] = useState(5)

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [selectedQuiz, setSelectedQuiz] = useState(null)

  const fetchQuizzes = async () => {
    setLoading(true)

    try {
      const data = await quizService.getQuizzesForDocument(documentId)
      setQuizzes(data?.data)
    } catch (error) {
      toast.error('Failed to fetch quizzes')


    } finally {
      setLoading(false)
    }

  }


  useEffect(() => {
    if (documentId) {
      fetchQuizzes()
    }
  }, [documentId])


  const handleGenerateQuiz = async () => {
    setGenerating(true)
    try {
      

    } catch (error) {

    }
  }



  return (
    <div>

    </div>
  )
}

export default QuizManager
