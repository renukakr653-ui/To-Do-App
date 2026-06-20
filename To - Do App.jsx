import {useState} from 'react';

 function ToDo(){
    const [task,setTask] = useState('');
    const [tasks,setTasks] = useState([]);
    const addTask = ()=>{
        if (task==='')
            return;
        setTasks([...tasks,task]);
        setTask('');
    };
    const deleteTask = (index) =>{
        setTasks(tasks.filter((_,i)=> i!==index));
    };
    return <div className='todo'><h1>TO DO APP</h1>
    <input type="text" value={task}  onChange={(e) =>setTask(e.target.value)} placeholder='Add Task'/>
    <button onClick={addTask}>ADD</button>

    <ul>{tasks.map((item,index)=>(
        <li key={index}>{item}
        
        <button onClick={()=>deleteTask(index)}>DELETE</button>
        </li>

    ))}</ul>
    </div>
    
}
export default ToDo;