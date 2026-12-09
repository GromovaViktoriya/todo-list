export const FilterButtons = ({setFilter}) => {

    const handleClearFilter=()=>{
        setFilter('all')
    }
    const handleActiveTasksFilter=()=>{
        setFilter('active')
    }
    const handleDoneTasksFilter=()=>{
        setFilter('done')
    }

    return (
        <div className='filtered-buttons'>
            <button onClick={handleClearFilter}>Все</button>
            <button onClick={handleActiveTasksFilter}>Активные</button>
            <button onClick={handleDoneTasksFilter}>Выполненные</button>
        </div>
    )
}