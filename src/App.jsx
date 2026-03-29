import { useState } from 'react'

function App() {
  let [todo,setTodo] = useState([]);//todo is array, set todo push inp to todo
  let [inp,setInp] = useState(); //inp is variable, setinput updates it
  let [edit,setEdit] = useState(false)
  let [editIndex,setEditIndex] = useState()
  let addTodo = () => {
    setTodo([...todo,inp])
    setInp("")
  }
  let delTodo = (index) => {
   todo.splice(index,1)
  setTodo([...todo])
  }
  let editFnx = (i) =>{
 setInp(todo[i])
 setEdit(true)
 setEditIndex(i);
  }
  let updateEdit = () => {
  todo.splice(editIndex,1,inp)
  setEditIndex();
  setEdit(false)
  setInp("")
  }

 return(
  <>
  <div>
  <input placeholder='Enter task' value={inp} style={{display:"inline"}} type="text" onChange={(e)=>setInp(e.target.value)}/>
  {
    edit?(<button onClick={()=>updateEdit()}>Edit</button>):(<button onClick={addTodo}>add</button>)
  }
  </div>
  {/* <h1>length: {todo.length}</h1> */}
  {/* <h1>your input : {inp}</h1> */}
{
    todo.map((el,i)=>(
      <div key={i}>
      <h1 style={{display:"inline"}} key={i}>{el}</h1>
      <button onClick={()=>delTodo(i)}>Delete</button> 
      <button onClick={()=>editFnx(i)}>Edit</button> 
      </div>
    ))
  }
  </>
  )
}

export default App;
