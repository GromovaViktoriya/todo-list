import {useEffect, useState} from "react";
import {createTask, deleteTask, getTasks, toggleTaskStatus, updateTask} from "../API.js";

export const useTasksApi = () => {
    const [tasks, setTasks] = useState([])
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null)

    const handleTasksLoaded = (res) => {
        setError(null)
        setTasks(res.data)
    }

    const handleTasksError = (error) => {
        setError(error.message)
    }

    const finishLoading = () => setIsLoading(false)

    const fetchTasks = () => getTasks().then(handleTasksLoaded, handleTasksError).finally(finishLoading)

    useEffect(() => {
        getTasks().then(handleTasksLoaded, handleTasksError).finally(finishLoading)
    }, [])

    const createTaskHandler = async (body) => {
        try {
            setError(null)
            const res = await createTask(body)
            setTasks(prevTasks => [res, ...prevTasks])
            return true
        } catch (error) {
            setError(error.message)
            return false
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
        setError(null)
        const results = await Promise.allSettled(tasksToDelete.map(task => deleteTask(task.id)))
        const deletedIds = new Set(
            tasksToDelete
                .filter((_, i) => results[i].status === 'fulfilled')
                .map(task => task.id)
        )
        setTasks(prevState => prevState.filter(task => !deletedIds.has(task.id)))

        const failed = results.find(result => result.status === 'rejected')
        if (failed) {
            setError(failed.reason?.message ?? 'Не удалось удалить часть задач')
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