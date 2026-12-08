import {useState} from "react";

export const InputTaskForm = ({setTasks}) => {
    const [text, setText] = useState('');

    const handleChange = (e) => {
        setText(e.target.value);
    }
    const handleClick = () => {
        const newTask={
            id: crypto.randomUUID(),
            title: text,
            isDone: false
        }
        setTasks(prevTasks => [...prevTasks, newTask]);
        setText('')
    }

    return (
        <div className="input-task-form">
            <input type="text" value={text} onChange={handleChange}/>
            <button className='input-btn' onClick={handleClick}>Добавить</button>
        </div>
    )
}