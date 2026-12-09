import {useState} from "react";

export const InputTaskForm = ({setTasks}) => {
    const [text, setText] = useState('');
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setError(null);
        setText(e.target.value);
    }
    const handleClick = () => {
        if (text.trim() === '') {
            setError('Нельзя добавить пустую задачу');
        } else {
            const newTask = {
                id: crypto.randomUUID(),
                title: text,
                isDone: false
            }
            setTasks(prevTasks => [...prevTasks, newTask]);
            setText('')
        }

    }

    return (
        <>
            <div className="input-task-form">
                <input type="text"
                       className={`input-text ${error && 'error'}`}
                       value={text}
                       onChange={handleChange}
                       placeholder="Введите текст задачи..."
                />
                <button className='input-btn' onClick={handleClick}>Добавить</button>
            </div>
            {error && <p className='error-message'>{error}</p>}
        </>

    )
}