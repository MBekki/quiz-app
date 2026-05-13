import { useEffect, useState } from 'react';
import questionsData from './data/index.json';

function shuffleArray(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

export default function App() {
    const [started, setStarted] = useState(false);
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [checkedAnswers, setCheckedAnswers] = useState({});

    useEffect(() => {
        // shuffle all questions
        const shuffledQuestions = shuffleArray(questionsData).map(q => ({
            ...q,
            options: shuffleArray(q.options),
        }));

        setQuestions(shuffledQuestions);
    }, []);

    const currentQuestion = questions[currentIndex];

    const handleSelect = index => {
        setSelectedAnswers(prev => ({
            ...prev,
            [currentIndex]: index,
        }));
    };

    const handleCheck = () => {
        setCheckedAnswers(prev => ({
            ...prev,
            [currentIndex]: true,
        }));
    };

    const next = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(prev => prev + 1);
        }
    };

    const prev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
        }
    };

    const calculateScore = () => {
        let score = 0;

        questions.forEach((q, i) => {
            const selectedIndex = selectedAnswers[i];

            if (
                selectedIndex !== undefined &&
                q.options[selectedIndex]?.isCorrect
            ) {
                score++;
            }
        });

        return score;
    };

    if (!started) {
        return (
            <div style={styles.container}>
                <h1 style={{ marginBottom: 20 }}>📚 Test App</h1>

                <p style={{ marginBottom: 20 }}>
                    Total Questions: {questions.length}
                </p>

                <button
                    style={styles.mainButton}
                    onClick={() => setStarted(true)}
                >
                    Start Test
                </button>
            </div>
        );
    }

    if (!currentQuestion) return null;

    const selectedIndex = selectedAnswers[currentIndex];
    const isChecked = checkedAnswers[currentIndex];

    return (
        <div style={styles.container}>
            <div style={styles.top}>
                <span>
                    {currentIndex + 1} / {questions.length}
                </span>

                <span>✅ {calculateScore()}</span>
            </div>

            <h2 style={styles.question}>{currentQuestion.question}</h2>

            <div>
                {currentQuestion.options.map((option, index) => {
                    let background = '#f1f1f1';
                    let border = '2px solid transparent';

                    if (isChecked) {
                        if (option.isCorrect) {
                            background = '#d4ffd4';
                            border = '2px solid green';
                        }

                        if (selectedIndex === index && !option.isCorrect) {
                            background = '#ffd6d6';
                            border = '2px solid red';
                        }
                    }

                    return (
                        <label
                            key={index}
                            style={{
                                ...styles.option,
                                background,
                                border,
                            }}
                        >
                            <input
                                type='radio'
                                name={`question-${currentIndex}`}
                                checked={selectedIndex === index}
                                onChange={() => handleSelect(index)}
                                disabled={isChecked}
                            />

                            <span>{option.variant}</span>
                        </label>
                    );
                })}
            </div>

            <div style={styles.actions}>
                <button
                    style={styles.button}
                    onClick={prev}
                    disabled={currentIndex === 0}
                >
                    Prev
                </button>

                {!isChecked ? (
                    <button
                        style={styles.button}
                        onClick={handleCheck}
                        disabled={selectedIndex === undefined}
                    >
                        Check
                    </button>
                ) : (
                    <button
                        style={styles.button}
                        onClick={next}
                        disabled={currentIndex === questions.length - 1}
                    >
                        Next
                    </button>
                )}
            </div>

            {currentIndex === questions.length - 1 &&
                checkedAnswers[currentIndex] && (
                    <div style={styles.result}>
                        🎯 Result: {calculateScore()} / {questions.length}
                    </div>
                )}
        </div>
    );
}

const styles = {
    container: {
        maxWidth: 420,
        margin: '0 auto',
        padding: 16,
        fontFamily: 'sans-serif',
    },

    top: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 20,
        fontWeight: 'bold',
    },

    question: {
        fontSize: 20,
        lineHeight: 1.5,
        marginBottom: 20,
    },

    option: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: 14,
        borderRadius: 12,
        marginBottom: 12,
        cursor: 'pointer',
    },

    actions: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: 10,
        marginTop: 20,
    },

    button: {
        flex: 1,
        padding: 12,
        border: 'none',
        borderRadius: 10,
        background: '#111',
        color: '#fff',
        fontSize: 16,
        cursor: 'pointer',
    },

    mainButton: {
        width: '100%',
        padding: 14,
        border: 'none',
        borderRadius: 12,
        background: '#111',
        color: '#fff',
        fontSize: 18,
        cursor: 'pointer',
    },

    result: {
        marginTop: 30,
        textAlign: 'center',
        fontSize: 24,
        fontWeight: 'bold',
    },
};
