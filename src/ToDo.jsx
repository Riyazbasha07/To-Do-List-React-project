import { useState } from "react"
export default function ToDoApp() {
    const [task, setTask] = useState("")
    const [taskList, setTaskList] = useState([])
    function addTask() {
        if (task) {
            setTaskList([...taskList, task]);
            setTask(""); 
        }
    }

    function deleteTask(i) {
        setTaskList(taskList.filter((_, index) => i !== index));
    }

    return (
        <div className="container">
            <h1>To-Do List</h1>
            <input type="text" placeholder="Add a new task" value={task} onChange={(e) => setTask(e.target.value)}  />
            <button className="btn" onClick={addTask}>Add Task</button>
            <ul>
                {taskList.map((taskItem, i) => (
                    <li key={i}>
                       <span>{taskItem}</span>  <button onClick={() => deleteTask(i)}>X</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}