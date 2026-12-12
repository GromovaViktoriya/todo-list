import {useState} from "react";

export const InputTaskForm = ({createTaskHandler}) => {
    const [text, setText] = useState('');
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setError(null);
        setText(e.target.value);
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleClick()
        }
    }
    const handleClick = () => {
        if (text.trim() === '') {
            setError('Нельзя добавить пустую задачу');
        } else {
            const newTask = {
                title: text.trim(),
            }
            void createTaskHandler(newTask)
            setText('')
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
                <button className='input-btn' onClick={handleClick}>Добавить</button>
            </div>
            {error && <p className='error-message'>{error}</p>}
        </>

    )
}