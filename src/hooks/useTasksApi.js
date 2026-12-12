import {useEffect, useState} from "react";
import {createTask, deleteTask, getTasks, toggleTaskStatus, updateTask} from "../API.js";

export const useTasksApi = () => {
    const [tasks, setTasks] = useState([])
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null)

    const fetchTasks = async () => {
        try {
            setError(null)
            const res = await getTasks()
            setTasks(res.data)
        } catch (error) {
            setError(error.message)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchTasks()
    }, [])

    const createTaskHandler = async (body) => {
        try {
            setError(null)
            const res = await createTask(body)
            setTasks(prevTasks => [res, ...prevTasks])
        } catch (error) {
            setError(error.message)
        }
    }

    const deleteTaskHandler = async (id) => {
        try {
            setError(null)
            await deleteTask(id)
            setTasks(prevTasks => prevTasks.filter((task) => task.id !== id))

        } catch (error) {
            setError(error.message)
        }
    }

    const updateTaskHandler = async (id, title) => {
        try {
            setError(null)
            await updateTask(id, {title})
            setTasks(prevTasks => prevTasks.map((task) => task.id === id ? {...task, title} : task))
        } catch (error) {
            setError(error.message)
        }
    }

    const toggleTaskStatusHandler = async (id) => {
        try {
            setError(null)
            await toggleTaskStatus(id)
            setTasks(prevTasks => prevTasks.map((task) => task.id === id ? {
                ...task,
                completed: !task.completed
            } : task))
        } catch (error) {
            setError(error.message)
        }
    }

    const deleteFinishedTasks = async () => {
        const tasksToDelete = tasks.filter((task) => task.completed)
        if (tasksToDelete.length === 0) {
            return
        }
        try {
            setError(null)
            await Promise.all(tasksToDelete.map(task => deleteTask(task.id)))
            setTasks(prevState => prevState.filter(task => !task.completed))
        } catch (error) {
            setError(error.message)
        }
    }


    return {
        tasks,
        deleteFinishedTasks,
        fetchTasks,
        createTaskHandler,
        deleteTaskHandler,
        toggleTaskStatusHandler,
        updateTaskHandler,
        isLoading,
        error
    }
}