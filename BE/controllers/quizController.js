import Quiz from "../models/Quiz.js";


//get all quizze

export const getQuizzes = async (req, res, next) => {
    try {
        const quizzes = await Quiz.find({
            userId: req.user._id,
            documentId: req.params.documentId
        }).populate('documentId', 'title fileName')
            .sort({ createdAt: -1 })

            res.status(200).json({ success: true, data: quizzes, count: quizzes.length })

    } catch (error) {
        next(error)
    }

}

export const getQuizById = async (req, res, next) => {
    try {

        const quiz = await Quiz.findOne({
            _id: req.params.id,
            userId: req.user._id
        })

        if (!quiz) {
            return res.status(404).json({ success: false, error: "Quiz not found", statusCode: 404 })
        }

        res.status(200).json({ success: true, data: quiz })

    } catch (error) {
        next(error)
    }
}

export const submitQuiz = async (req, res, next) => {
    try {
        
        const { answers } = req.body;

        if (!answers || !Array.isArray(answers)) {
            return res.status(400).json({ success: false, error: "Invalid answers format", statusCode: 400 });
        }


        const quiz = await Quiz.findOne({
            _id: req.params.id,
            userId: req.user._id
        });


        if (!quiz) {
            return res.status(404).json({ success: false, error: "Quiz not found", statusCode: 404 });
        }


        if(quiz.completedAt ){
            return res.status(400).json({ success: false, error: "Quiz already completed", statusCode: 400 });
        }


        let correctCount = 0;
        const userAnswers=[]

        answers.forEach((answer, index) => {

            const  { questionIndex, selectedAnswer } = answer;

            if (questionIndex < quiz.questions.length) {

                const question = quiz.questions[questionIndex];

                // correctAnswer is stored as a 1-based index string ("1","2","3","4")
                // selectedAnswer is the actual option text sent from the frontend
                const correctIndex = parseInt(question.correctAnswer, 10) - 1;
                const correctAnswerText = question.options[correctIndex];
                const isCorrect = selectedAnswer === correctAnswerText;

                if (isCorrect) {
                    correctCount++;
                }

                userAnswers.push({ questionIndex, selectedAnswer, isCorrect, answeredAt: new Date() });
            }


        })

        const score = Math.round((correctCount / quiz.totalQuestions) * 100);

        quiz.userAnswers = userAnswers;
        quiz.score = score;
        quiz.completedAt = new Date();

        await quiz.save();

        res.status(200).json({ success: true, data: { score, quiz: quiz._id, correctCount, totalQuestions: quiz.totalQuestions, percentage: score }, userAnswers , message: "Quiz submitted successfully" });

    } catch (error) {
        next(error);
    }
};

export const getQuizResults = async (req, res, next) => {
    try {

        const quiz = await Quiz.findOne({
            _id: req.params.id,
            userId: req.user._id
        }).populate('documentId', 'title');

        if (!quiz) {
            return res.status(404).json({ success: false, error: "Quiz not found", statusCode: 404 });
        } 

        if(!quiz.completedAt){
            return res.status(400).json({ success: false, error: "Quiz not completed yet", statusCode: 400 });

        }

        const detailedResults = quiz.questions.map((question, index) => {
            const userAnswer = quiz.userAnswers.find(ans => ans.questionIndex === index);
            return {
                questionIndex: index,
                question: question.question,
                options: question.options,
                correctAnswer: question.correctAnswer,
                selectedAnswer: userAnswer?.selectedAnswer ||null,
                isCorrect: userAnswer?.isCorrect || false,
                explanation: question.explanation || '',
                
            };
        
            
        });

        res.status(200).json({ success: true, data: { 

            quiz: {id: quiz._id, document: quiz.documentId, title: quiz.title, score: quiz.score, totalQuestions: quiz.totalQuestions, completedAt: quiz.completedAt },
            results: detailedResults

        } });

    } catch (error) {
        next(error)
    }
}

export const deleteQuiz = async (req, res, next) => {
    try {
        const quiz = await Quiz.findOne({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!quiz) {
            return res.status(404).json({ success: false, error: "Quiz not found", statusCode: 404 });
        }

        await Quiz.deleteOne();

        res.status(200).json({ success: true, message: "Quiz deleted successfully" });
    } catch (error) {
        next(error)
    }

}

