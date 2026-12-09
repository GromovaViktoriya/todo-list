import {Header} from "./Header.jsx";
import {useEffect, useState} from "react";
import {InputTaskForm} from "./InputTaskForm.jsx";
import './app.css'
import {TasksList} from "./TasksList.jsx";
import {Footer} from "./Footer.jsx";
import {FilterButtons} from "./FilterButtons.jsx";

const task = {
    id: crypto.randomUUID(),
    title: "Устроиться на работу frontend-разработчиком",
    isDone: false,
}



function App() {
    const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem('tasks')) || [task])
    const [filter, setFilter] = useState('all')

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks])

    const deleteTask = (id) => {
        setTasks(prevTasks => prevTasks.filter((task) => task.id !== id))
    }

    const isDoneChecked = (id) => {
        setTasks(prevTasks => prevTasks.map(task => task.id === id ? {...task, isDone: !task.isDone} : task))
    }

    const editTask = (id, title) => {
        setTasks(prevTasks => prevTasks.map(task => task.id === id ? {...task, title} : task))
    }

    const deleteFinishedTasks = () => {
        setTasks(prevTasks => prevTasks.filter(task => task.isDone === false))
    }

    const filteredTasks = tasks.filter(task => {
        if (filter === "active") return !task.isDone;
        if (filter === "done") return task.isDone;
        return true;
    });

    const activeTasksLength = tasks.filter(task => !task.isDone).length

    return (
        <div className='app'>
            <div className='todolist-container'>
                <Header/>
                <InputTaskForm setTasks={setTasks}/>
                <TasksList tasks={filteredTasks}
                           deleteTask={deleteTask}
                           editTask={editTask}
                           isDoneChecked={isDoneChecked}
                />
                <FilterButtons setFilter={setFilter}/>
                <Footer taskLength={activeTasksLength}
                        deleteFinishedTasks={deleteFinishedTasks}
                />
            </div>
        </div>
    )
}

export default App
