import { useState } from 'react'

const topics = {
  anatomy: {
    title: 'Cardiac Anatomy',
    content: (
      <>
        <h3>Heart Structure</h3>
        <p>
          The human heart is a muscular organ about the size of a fist, located slightly left of center in the chest.
          It consists of four chambers: two upper atria and two lower ventricles.
        </p>

        <h3>Four Chambers</h3>
        <ul>
          <li><strong>Right Atrium:</strong> Receives deoxygenated blood from the body via the superior and inferior vena cava</li>
          <li><strong>Right Ventricle:</strong> Pumps deoxygenated blood to the lungs through the pulmonary artery</li>
          <li><strong>Left Atrium:</strong> Receives oxygenated blood from the lungs via the pulmonary veins</li>
          <li><strong>Left Ventricle:</strong> Pumps oxygenated blood to the body through the aorta (thickest chamber)</li>
        </ul>

        <h3>Heart Valves</h3>
        <ul>
          <li><strong>Tricuspid Valve:</strong> Between right atrium and right ventricle</li>
          <li><strong>Pulmonary Valve:</strong> Between right ventricle and pulmonary artery</li>
          <li><strong>Mitral Valve:</strong> Between left atrium and left ventricle</li>
          <li><strong>Aortic Valve:</strong> Between left ventricle and aorta</li>
        </ul>
      </>
    )
  },
  physiology: {
    title: 'Cardiac Physiology',
    content: (
      <>
        <h3>Cardiac Cycle</h3>
        <p>
          The cardiac cycle consists of all the events that occur during one heartbeat,
          including both systole (contraction) and diastole (relaxation).
        </p>

        <h3>Phases of the Cardiac Cycle</h3>
        <ul>
          <li><strong>Atrial Systole:</strong> Atria contract, pushing blood into ventricles</li>
          <li><strong>Ventricular Systole:</strong> Ventricles contract, ejecting blood into arteries</li>
          <li><strong>Diastole:</strong> All chambers relax, allowing filling with blood</li>
        </ul>

        <h3>Key Concepts</h3>
        <ul>
          <li><strong>Stroke Volume:</strong> Amount of blood pumped per beat (~70mL)</li>
          <li><strong>Cardiac Output:</strong> Volume of blood pumped per minute (CO = HR × SV)</li>
          <li><strong>Ejection Fraction:</strong> Percentage of blood ejected from left ventricle (normal: 55-70%)</li>
        </ul>

        <h3>Electrical Conduction System</h3>
        <ul>
          <li><strong>SA Node:</strong> Natural pacemaker (60-100 bpm)</li>
          <li><strong>AV Node:</strong> Delays impulse before ventricular contraction</li>
          <li><strong>Bundle of His:</strong> Conducts impulses to ventricles</li>
          <li><strong>Purkinje Fibers:</strong> Distribute impulse throughout ventricles</li>
        </ul>
      </>
    )
  },
  pathology: {
    title: 'Common Cardiac Pathologies',
    content: (
      <>
        <h3>Coronary Artery Disease (CAD)</h3>
        <p>
          Buildup of plaque in coronary arteries, reducing blood flow to the heart muscle.
          Can lead to angina, heart attack, or sudden cardiac death.
        </p>

        <h3>Heart Failure</h3>
        <p>
          Condition where the heart cannot pump enough blood to meet the body's needs.
          Can be systolic (reduced pumping) or diastolic (impaired filling).
        </p>

        <h3>Arrhythmias</h3>
        <ul>
          <li><strong>Atrial Fibrillation:</strong> Irregular, rapid atrial rhythm</li>
          <li><strong>Ventricular Tachycardia:</strong> Fast rhythm originating in ventricles</li>
          <li><strong>Bradycardia:</strong> Abnormally slow heart rate (&lt;60 bpm)</li>
        </ul>

        <h3>Valvular Disorders</h3>
        <ul>
          <li><strong>Stenosis:</strong> Narrowing of valve opening</li>
          <li><strong>Regurgitation:</strong> Valve doesn't close properly, allowing backflow</li>
        </ul>

        <h3>Myocardial Infarction (Heart Attack)</h3>
        <p>
          Death of heart muscle due to blocked coronary artery. Symptoms include chest pain,
          shortness of breath, nausea, and pain radiating to arm or jaw.
        </p>
      </>
    )
  }
}

const quizQuestions = [
  {
    question: "Which chamber of the heart has the thickest wall?",
    options: [
      "Right Atrium",
      "Right Ventricle",
      "Left Atrium",
      "Left Ventricle"
    ],
    correct: 3,
    explanation: "The left ventricle has the thickest wall because it must generate enough pressure to pump blood throughout the entire body."
  },
  {
    question: "What is the normal resting heart rate range for adults?",
    options: [
      "40-60 bpm",
      "60-100 bpm",
      "100-120 bpm",
      "120-140 bpm"
    ],
    correct: 1,
    explanation: "A normal resting heart rate for adults ranges from 60 to 100 beats per minute."
  },
  {
    question: "Which valve is located between the left atrium and left ventricle?",
    options: [
      "Tricuspid Valve",
      "Pulmonary Valve",
      "Mitral Valve",
      "Aortic Valve"
    ],
    correct: 2,
    explanation: "The mitral valve (also called bicuspid valve) is located between the left atrium and left ventricle."
  },
  {
    question: "What does 'cardiac output' measure?",
    options: [
      "The electrical activity of the heart",
      "The volume of blood pumped per minute",
      "The pressure in the arteries",
      "The size of the heart chambers"
    ],
    correct: 1,
    explanation: "Cardiac output is the volume of blood pumped by the heart per minute, calculated as heart rate × stroke volume."
  },
  {
    question: "Which structure is known as the heart's natural pacemaker?",
    options: [
      "AV Node",
      "SA Node",
      "Bundle of His",
      "Purkinje Fibers"
    ],
    correct: 1,
    explanation: "The SA (sinoatrial) node is the heart's natural pacemaker, initiating the electrical impulses that regulate heartbeat."
  }
]

function App() {
  const [activeTab, setActiveTab] = useState('anatomy')
  const [quizStarted, setQuizStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState([])

  const startQuiz = () => {
    setQuizStarted(true)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setAnswers([])
  }

  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return
    setSelectedAnswer(index)

    const isCorrect = index === quizQuestions[currentQuestion].correct
    if (isCorrect) {
      setScore(score + 1)
    }
    setAnswers([...answers, { question: currentQuestion, selected: index, correct: isCorrect }])
  }

  const nextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
    } else {
      setShowResult(true)
    }
  }

  const renderQuiz = () => {
    if (!quizStarted) {
      return (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h2>Test Your Cardiac Knowledge</h2>
          <p style={{ marginTop: '1rem', marginBottom: '2rem' }}>
            Take this quiz to assess your understanding of cardiac anatomy, physiology, and pathology.
          </p>
          <button
            onClick={startQuiz}
            style={{
              padding: '1rem 2rem',
              fontSize: '1.1rem',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Start Quiz
          </button>
        </div>
      )
    }

    if (showResult) {
      const percentage = Math.round((score / quizQuestions.length) * 100)
      return (
        <div className="quiz-result">
          <h2>Quiz Complete!</h2>
          <p style={{ fontSize: '3rem', margin: '1rem 0' }}>{score}/{quizQuestions.length}</p>
          <p style={{ fontSize: '1.5rem' }}>Score: {percentage}%</p>
          <p style={{ marginTop: '1rem' }}>
            {percentage >= 80 ? "Excellent work!" :
             percentage >= 60 ? "Good job! Keep studying." :
             "Keep learning and try again!"}
          </p>
          <button onClick={startQuiz}>Retake Quiz</button>
        </div>
      )
    }

    const question = quizQuestions[currentQuestion]
    return (
      <div className="quiz-container">
        <div style={{ marginBottom: '2rem', color: '#666' }}>
          Question {currentQuestion + 1} of {quizQuestions.length}
        </div>
        <div className="question-card">
          <h3>{question.question}</h3>
          <div className="options">
            {question.options.map((option, index) => (
              <div
                key={index}
                className={`option ${
                  selectedAnswer === index ?
                    index === question.correct ? 'correct' : 'incorrect'
                    : ''
                } ${selectedAnswer !== null && index === question.correct ? 'correct' : ''}`}
                onClick={() => handleAnswer(index)}
              >
                {option}
              </div>
            ))}
          </div>
          {selectedAnswer !== null && (
            <div style={{ marginTop: '1.5rem' }}>
              <p style={{
                padding: '1rem',
                background: '#e8f4f8',
                borderRadius: '8px',
                color: '#2c3e50'
              }}>
                <strong>Explanation:</strong> {question.explanation}
              </p>
              <button
                onClick={nextQuestion}
                style={{
                  marginTop: '1rem',
                  padding: '0.75rem 1.5rem',
                  background: '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 'bold'
                }}
              >
                {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'See Results'}
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Cardiac Education Platform</h1>
        <p>Learn about heart anatomy, physiology, and pathology</p>
      </header>

      <nav className="nav">
        <button
          className={activeTab === 'anatomy' ? 'active' : ''}
          onClick={() => setActiveTab('anatomy')}
        >
          Anatomy
        </button>
        <button
          className={activeTab === 'physiology' ? 'active' : ''}
          onClick={() => setActiveTab('physiology')}
        >
          Physiology
        </button>
        <button
          className={activeTab === 'pathology' ? 'active' : ''}
          onClick={() => setActiveTab('pathology')}
        >
          Pathology
        </button>
        <button
          className={activeTab === 'quiz' ? 'active' : ''}
          onClick={() => { setActiveTab('quiz'); setQuizStarted(false); }}
        >
          Quiz
        </button>
      </nav>

      <main className="content">
        {activeTab === 'quiz' ? (
          renderQuiz()
        ) : (
          <div className="topic-card">
            <h2>{topics[activeTab].title}</h2>
            {topics[activeTab].content}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
