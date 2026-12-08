import {useState} from "react";

export const Task = ({task, deleteTask, editTask, isDoneChecked}) => {
    const [isEdited, setIsEdited] = useState(false);
    const [newTitle, setNewTitle] = useState(task.title);


    const handleDelete = () => {
        deleteTask(task.id)
    }

    const handleIsDone = () => {
        isDoneChecked(task.id)
    }

    const handleNewTitle = (e) => {
        setNewTitle(e.target.value)
        editTask(task.id, e.target.value)
    }

    const openEdit = () => {
        setIsEdited(true);
    }

    const closeEdit = (e) => {
        e.key === "Enter" && setIsEdited(false);

    }


    return (
        <div className='task'>
            <div className={'taskCheckBlock'}>
                <input type='checkbox' checked={task.isDone} onClick={handleIsDone}/>
                { isEdited
                    ? <input type="text" className='edit-input' value={newTitle} onChange={handleNewTitle} onKeyDown={closeEdit}/>
                    : <p className={`task.title ${task.isDone ? 'checked' : ''}`}>{task.title}</p>
                }
            </div>
            <button className='taskBtn' onClick={openEdit}>✏️</button>
            <button className='taskBtn' onClick={handleDelete}>🗑️</button>
        </div>
    )
}