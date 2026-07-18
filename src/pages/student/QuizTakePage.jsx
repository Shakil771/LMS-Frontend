import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiCheckCircle, HiXCircle, HiOutlineClock } from 'react-icons/hi';
// import { quizApi } from '../api/quizApi';
// import Spinner from '../components/ui/Spinner';
// import Button from '../components/ui/Button';
// import { cn } from '../utils/cn';

const QuizTakePage = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const [answers, setAnswers] = useState({}); // { questionId: [optionId, ...] }
  const [startedAt] = useState(new Date().toISOString());
  const [result, setResult] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ['quiz-take', quizId],
    queryFn: () => quizApi.getForTaking(quizId),
  });

  const quiz = data?.data?.quiz;
  const attemptsRemaining = data?.data?.attemptsRemaining;

  const submitMutation = useMutation({
    mutationFn: () =>
      quizApi.submit(quizId, {
        answers: Object.entries(answers).map(([questionId, selectedOptionIds]) => ({ questionId, selectedOptionIds })),
        startedAt,
      }),
    onSuccess: (res) => {
      setResult(res.data);
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to submit quiz'),
  });

  const toggleOption = (questionId, optionId, isSingleChoice) => {
    setAnswers((prev) => {
      const current = prev[questionId] || [];
      if (isSingleChoice) {
        return { ...prev, [questionId]: [optionId] };
      }
      const exists = current.includes(optionId);
      return { ...prev, [questionId]: exists ? current.filter((id) => id !== optionId) : [...current, optionId] };
    });
  };

  if (isLoading) return <Spinner fullPage />;
  if (!quiz) return <div className="text-center py-20">Quiz not found.</div>;

  if (result) {
    const { attempt, detailedResults } = result;
    return (
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="card-surface p-8 text-center">
          {attempt.isPassed ? (
            <HiCheckCircle className="h-16 w-16 text-success mx-auto" />
          ) : (
            <HiXCircle className="h-16 w-16 text-danger mx-auto" />
          )}
          <h1 className="mt-4 text-2xl font-black">{attempt.isPassed ? 'You Passed!' : 'Not Quite'}</h1>
          <p className="mt-2 text-ink-muted">
            You scored <span className="font-bold">{attempt.scorePercentage}%</span> ({attempt.earnedPoints}/
            {attempt.totalPoints} points)
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button variant="outline" onClick={() => navigate(-1)}>
              Back to Course
            </Button>
            {!attempt.isPassed && (
              <Button
                onClick={() => {
                  setResult(null);
                  setAnswers({});
                }}
              >
                Retake Quiz
              </Button>
            )}
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <h2 className="font-bold text-lg">Review Answers</h2>
          {detailedResults.map((q, idx) => (
            <div key={q.questionId} className="card-surface p-5">
              <p className="font-semibold text-sm">
                {idx + 1}. {q.questionText}
              </p>
              <div className="mt-3 space-y-1.5">
                {q.options.map((opt) => {
                  const wasSelected = q.selectedOptionIds.includes(opt._id);
                  return (
                    <div
                      key={opt._id}
                      className={cn(
                        'flex items-center gap-2 px-3 py-2 rounded text-sm',
                        opt.isCorrect && 'bg-green-50 dark:bg-green-900/20 text-success',
                        wasSelected && !opt.isCorrect && 'bg-red-50 dark:bg-red-900/20 text-danger'
                      )}
                    >
                      {opt.isCorrect && <HiCheckCircle className="h-4 w-4 flex-shrink-0" />}
                      {wasSelected && !opt.isCorrect && <HiXCircle className="h-4 w-4 flex-shrink-0" />}
                      {opt.text}
                    </div>
                  );
                })}
              </div>
              {q.explanation && <p className="mt-2 text-xs text-ink-muted italic">{q.explanation}</p>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-black">{quiz.title}</h1>
        <p className="mt-1 text-sm text-ink-muted">{quiz.description}</p>
        <div className="mt-3 flex items-center gap-4 text-sm text-ink-muted">
          <span>Passing score: {quiz.passingScorePercentage}%</span>
          {quiz.timeLimitMinutes > 0 && (
            <span className="flex items-center gap-1">
              <HiOutlineClock className="h-4 w-4" /> {quiz.timeLimitMinutes} min
            </span>
          )}
          {attemptsRemaining !== null && <span>{attemptsRemaining} attempts remaining</span>}
        </div>
      </div>

      <div className="space-y-6">
        {quiz.questions.map((q, idx) => (
          <div key={q._id} className="card-surface p-5">
            <p className="font-semibold text-sm mb-3">
              {idx + 1}. {q.questionText}{' '}
              <span className="text-xs text-ink-muted font-normal">
                ({q.type === 'single-choice' ? 'select one' : 'select all that apply'})
              </span>
            </p>
            <div className="space-y-2">
              {q.options.map((opt) => {
                const isSelected = (answers[q._id] || []).includes(opt._id);
                return (
                  <label
                    key={opt._id}
                    className={cn(
                      'flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border cursor-pointer text-sm transition-colors',
                      isSelected
                        ? 'border-primary bg-primary-50 dark:bg-primary-900/30'
                        : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
                    )}
                  >
                    <input
                      type={q.type === 'single-choice' ? 'radio' : 'checkbox'}
                      name={q._id}
                      checked={isSelected}
                      onChange={() => toggleOption(q._id, opt._id, q.type === 'single-choice')}
                    />
                    {opt.text}
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <Button
        fullWidth
        className="mt-6"
        onClick={() => submitMutation.mutate()}
        isLoading={submitMutation.isPending}
        disabled={Object.keys(answers).length < quiz.questions.length}
      >
        Submit Quiz
      </Button>
    </div>
  );
};

export default QuizTakePage;
