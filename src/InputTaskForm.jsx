import {useState} from "react";

export const InputTaskForm = ({createTaskHandler}) => {
    const [text, setText] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setError(null);
        setText(e.target.value);
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleClick()
        }
    }
    const handleClick = async () => {
        if (text.trim() === '') {
            setError('Нельзя добавить пустую задачу');
        } else {
            setLoading(true);
            const newTask = {
                title: text.trim(),
            }
            await createTaskHandler(newTask)
            setText('')
            setLoading(false);
        }
    }

    return (
        <>
            <div className="input-task-form">
                <input type="text"
                       className={`input-text ${error? 'error': ''}`}
                       value={text}
                       onChange={handleChange}
                       onKeyDown={handleKeyDown}
                       placeholder="Введите текст задачи..."
                />
                <button className='input-btn' onClick={handleClick} disabled={loading}>Добавить</button>
            </div>
            {error && <p className='error-message'>{error}</p>}
        </>

    )
}