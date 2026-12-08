import {Header} from "./Header.jsx";
import {useState} from "react";
import {InputTaskForm} from "./InputTaskForm.jsx";
import './app.css'
import {TasksList} from "./TasksList.jsx";

const task = {
    id: crypto.randomUUID(),
    title: "Устроиться на работу frontend-разработчиком",
    isDone: false,
}

function App() {
    const [tasks, setTasks] = useState([task])

    const deleteTask = (id) => {
        setTasks(prevTasks => prevTasks.filter((task) => task.id !== id))
    }

    const isDoneChecked = (id) => {
        setTasks(prevTasks => prevTasks.map(task => task.id === id ? {...task, isDone: !task.isDone} : task))
    }

    const editTask = (id, title) => {
        setTasks(prevTasks => prevTasks.map(task => task.id === id ? {...task, title} : task))
    }

    return (
        <div className='app'>
            <Header/>
            <InputTaskForm setTasks={setTasks}/>
            <TasksList tasks={tasks} deleteTask={deleteTask} editTask={editTask} isDoneChecked={isDoneChecked}/>
        </div>
    )
}

export default App
