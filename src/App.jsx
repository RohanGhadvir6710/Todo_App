import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import Navbar from './container/Navbar'
import { v4 as uuidv4 } from 'uuid';



function App() {
  const [count, setCount] = useState(0)
  const [todo,setTodo]=useState("")
  const [todos,setTodos]=useState([])
  const [showFinished,setshowFinished] = useState(true)
useEffect(() => {
      
    let todoString=localStorage.getItem("todos")
    if(todoString)
    {
       let todos=JSON.parse(localStorage.getItem("todos"))
       setTodos(todos)
    }
}, [])



  const saveToLS=(params) => {
    localStorage.setItem("todos",JSON.stringify(todos))
  }
  
   const handleAdd=(e)=>
  { 
    setTodos([...todos,{id:uuidv4(),todo,isCompleted:false}])
    setTodo("")
    saveToLS()
  }



  const handleEdit=(e,id)=>
  {
     let t= todos.filter(item=>item.id===id)
     setTodo(t[0].todo)

     let newTodos=todos.filter(item=>
    {
      return item.id!=id
    }
    );
    
    setTodos(newTodos)
    saveToLS()
  }

  const handleDelete=(e,id)=>
  {
   let index=todos.findIndex((item)=>
    {
      return item.id===id;
    });

    let newTodos=todos.filter(item=>
    {
      return item.id!=id
    }
    );
    
    setTodos(newTodos)
    saveToLS()
  }

  const handleChange=(e)=>
  {
    setTodo(e.target.value)
  }

  const handleCheckBox=(e)=>
  {
    let id=e.target.name
    // todos.filter(todos.includes(id).isCompleted?false:true)
    let index=todos.findIndex((item)=>
    {
      return item.id===id;
    });

    let newTodos=[...todos];
    newTodos[index].isCompleted=!newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS()
  }


  const toggleFinished=(e)=>
{
setshowFinished(!showFinished)
}

  return (
    <>
   
      <Navbar/>
     <div className="mx-3 md:container bg-violet-100 md:mx-auto  rounded-xl p-5 my-5 min-h-[80vh] md:w-1/2">
     <h1 className='font-bold text-center text-3xl'>iTask-Manage Your Todos At One Place</h1>
        <div className="addTodo text-2xl font-bold my-5 flex flex-col gap-4">
            <h2>Add a Todo</h2>
            <div className="flex">
              <input onChange={handleChange} value={todo} type="text" className="bg-white w-full rounded-full outline-0 px-2 font-normal text-[18px]"/>
            <button onClick={handleAdd} disabled={todo.length<=3} className="bg-violet-800 hover:bg-violet-950 text-white px-3 py-1 rounded-full text-sm font-bold  disabled:bg-violet-700 mx-3 ">Save</button>
            </div>
        </div>
        <input type="checkbox" name="" id="show" checked={showFinished} onChange={toggleFinished}/> 
        <label htmlFor="show" className='mx-2'>Show Finished</label>
        <hr />
        <h2 className="text-2xl font-bold">Your Todos</h2>
        <div className="todos">
          {todos.length==0 && <div>No todos to dispay</div>}
          {todos.map((item)=>
          {
            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex justify-between my-3">
              <div className="flex gap-5 ">
                <input name={item.id} onChange={handleCheckBox} type="checkbox" checked={item.isCompleted}  id="" />
            <div className={item.isCompleted?"line-through":"" }  >{item.todo}</div>
              </div>
            <div className="buttons flex h-full">
              <button onClick={(e)=>{handleEdit(e,item.id)}} className="bg-violet-800 hover:bg-violet-950 text-white px-2 py-1 rounded-md text-sm font-bold mx-1"><FaEdit /></button>
              <button onClick={(e)=>{handleDelete(e,item.id)}} className="bg-violet-800 hover:bg-violet-950 text-white px-2 py-1 rounded-md text-sm font-bold mx-1"><MdDeleteForever /></button>
            </div>
          </div>
          })}
      </div>
     </div>
    </>
  )
}

export default App
