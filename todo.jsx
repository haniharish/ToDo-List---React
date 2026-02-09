import React , { useState } from "react";
import "./Todo.css";

function Todo(){

  const [t , setT] = useState("");
  const [arr , setArr] = useState([]);

  function addTask(){
    if(t == "") return;

    let obj = {
      id : arr.length + 1,
      name : t,
      completed : false
    };

    setArr([...arr , obj]);
    setT("");
  }

  function deleteTask(i){
    setArr(arr.filter((x)=> x.id != i));
  }

  function markCompleted(i){
    setArr(
      arr.map((x)=>{
        if(x.id == i){
          return { ...x , completed : !x.completed };
        }
        else{
          return x;
        }
      })
    );
  }

  let completedCount = arr.filter((x)=> x.completed == true).length;
  let pendingCount = arr.length - completedCount;

  return(
    <div className="container">

      <h2>Todo App</h2>

      <input type="text"
        value={t}
        placeholder="Enter task"
        onChange={(e)=> setT(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {
          arr.map((item)=>(
            <li key={item.id}>
              <input type="checkbox"
                checked={item.completed}
                onChange={()=> markCompleted(item.id)}
              />
              {item.name}
              <button onClick={()=> deleteTask(item.id)}>Delete</button>
            </li>
          ))
        }
      </ul>

      <p>Pending Tasks: {pendingCount}</p>
      <p>Completed Tasks: {completedCount}</p>

    </div>
  );
}

export default Todo;
