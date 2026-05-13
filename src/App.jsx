import { useEffect, useState } from 'react';
import questionsData from './data/index.json'; // your JSON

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
        // random 30 questions + shuffle options
        const shuffledQuestions = shuffleArray(questionsData)
            .slice(0, 30)
            .map(q => ({
                ...q,
                options: shuffleArray(q.options),
            }));

        setQuestions(shuffledQuestions);
    }, []);

    const currentQuestion = questions[currentIndex];

    const handleSelect = index => {
        setSelectedAnswers({
            ...selectedAnswers,
            [currentIndex]: index,
        });
    };

    const handleCheck = () => {
        setCheckedAnswers({
            ...checkedAnswers,
            [currentIndex]: true,
        });
    };

    const next = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const prev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const calculateScore = () => {
        let score = 0;

        questions.forEach((q, i) => {
            const selectedIndex = selectedAnswers[i];
            if (
                selectedIndex !== undefined &&
                q.options[selectedIndex].isCorrect
            ) {
                score++;
            }
        });

        return score;
    };

    if (!started) {
        return (
            <div style={styles.container}>
                <h2>📚 Test App</h2>
                <button style={styles.button} onClick={() => setStarted(true)}>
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
            <h4>
                Question {currentIndex + 1} / {questions.length}
            </h4>

            <p style={styles.question}>{currentQuestion.question}</p>

            <div>
                {currentQuestion.options.map((opt, index) => {
                    let bg = '#f3f3f3';

                    if (isChecked) {
                        if (opt.isCorrect)
                            bg = '#c8f7c5'; // green
                        else if (index === selectedIndex) bg = '#f7c5c5'; // red
                    }

                    return (
                        <label
                            key={index}
                            style={{ ...styles.option, background: bg }}
                        >
                            <input
                                type='radio'
                                name='option'
                                checked={selectedIndex === index}
                                onChange={() => handleSelect(index)}
                            />
                            {opt.variant}
                        </label>
                    );
                })}
            </div>

            <div style={styles.actions}>
                <button onClick={prev} disabled={currentIndex === 0}>
                    Prev
                </button>

                {!isChecked && (
                    <button
                        onClick={handleCheck}
                        disabled={selectedIndex === undefined}
                    >
                        Check
                    </button>
                )}

                <button
                    onClick={next}
                    disabled={currentIndex === questions.length - 1}
                >
                    Next
                </button>
            </div>

            {currentIndex === questions.length - 1 && (
                <div style={{ marginTop: 20 }}>
                    <h3>
                        Result: {calculateScore()} / {questions.length}
                    </h3>
                </div>
            )}
        </div>
    );
}

const styles = {
    container: {
        maxWidth: 400,
        margin: '0 auto',
        padding: 16,
        fontFamily: 'sans-serif',
    },
    question: {
        fontSize: 18,
        marginBottom: 12,
    },
    option: {
        display: 'block',
        padding: 10,
        borderRadius: 8,
        marginBottom: 8,
        cursor: 'pointer',
    },
    actions: {
        marginTop: 16,
        display: 'flex',
        justifyContent: 'space-between',
        gap: 8,
    },
    button: {
        padding: '10px 16px',
        borderRadius: 8,
        border: 'none',
        background: '#333',
        color: '#fff',
        cursor: 'pointer',
    },
};
