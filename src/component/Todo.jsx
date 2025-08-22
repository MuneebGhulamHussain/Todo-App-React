import React, { useState } from 'react'
import styles from "./Todo.module.css"
import ButtonComp from './ButtonComp'
import TextfeildComp from './TextfeildComp'
const Todo = () => {

    const [todoValue, settodoValue] = useState("")
    const [todos, setTodos] = useState([])



    const addTodo=()=>{
        // console.log(todos)  
        if(!todoValue){
            alert("Input Feild Recquired!")
            return
        }
        todos.push(todoValue)
        console.log(todos)
        setTodos([...todos])
        settodoValue("")
    }

    const deleteTodo=(index)=>{
        console.log(index)
        todos.splice(index,1)
        setTodos([...todos])
    }

    const editTodo=(index)=>{
        console.log(index)
        let newValue=prompt("Enter New Todo",todos[index])
        todos.splice(index,1,newValue)
        setTodos([...todos ])
    }

const [status, setstatus] = useState(null)


    const editHandler=(indexNumber)=>{
        setstatus(indexNumber)
    }

    const [editInputValue, setEditInputValue] = useState("")


    const saveHandler=(index)=>{
        console.log(editInputValue,"saveHandler")
        if(!editInputValue){
            alert("Value Not Exist !")
            return
        }
        todos.splice(index,1,editInputValue)
        setTodos([...todos])
        setstatus(null)
    }


    const delAll=()=>{
        todos.splice(0,todos.length)
        setTodos([...todos])
    }

  return (
    <>
        <div className={styles.extraContainer}>
            <h1 className={styles.heading}>TODO APP</h1>
            <div className={styles.mainParent}>
                <div className={styles.forInput}>
                    {/* <input type="text" placeholder='Enter Todo...'
                    onChange={(event)=>{
                        settodoValue(event.target.value)
                    }}
                    value={todoValue}
                    /> */}

                    <TextfeildComp
                    type={"text"}
                    placeholder={"Enter Todo..."}
                    onchange={(event)=> settodoValue(event.target.value)}
                    value={todoValue}

                    />

                    <div className={styles.btnParent}>
                        {/* <button onClick={addTodo} className={styles.btn1}><i class="fa-solid fa-plus"></i></button>
                        <button onClick={delAll} className={styles.btn1}><i class="fa-solid fa-trash"></i></button> */}
                        <ButtonComp  onclick={addTodo} title=<i class="fa-solid fa-plus"></i>/>
                        <ButtonComp  onclick={delAll} title=<i class="fa-solid fa-trash"></i>  /  >
                    </div>
                </div>

            <div className={styles.forListingParent}>

                {todos.map((element,index)=>{
                    return status==index?(
                        <div key={index} className={styles.inputBtnParent} >
                        {/* <input type="text" placeholder='Enter Edit Value....'
                        onChange={(e)=>setEditInputValue(e.target.value)}
                        value={editInputValue}
                        /> */}

                        <TextfeildComp
                        placeholder="Enter Edit Todo Value..."
                          onchange={(e)=>setEditInputValue(e.target.value)}
                        value={editInputValue}
                        style={{
                            transition:"all ease-in 1s",
                             width: "350px",
                            //  width: "1000px",
                             fontSize: "1.2em",
                             outline: "none",
                             border: "none",
                             fontFamily: "Fugaz One",
                             paddingLeft: "10px",
                             borderBottomLeftRadius:" 10px",
                             borderTopLeftRadius: "10px",
                        } }
                        />

                        <ButtonComp onclick={()=>saveHandler(index)}  title=<i class="fa-solid fa-bookmark"></i> style={{    width: "67px",
    height: "35px",
    borderRadius: "8px",
    fontSize: "1.1em",
 background: "linear-gradient(135deg, #667eea, #764ba2)",
            color: "white",
            scale:"none",
    border: "none",
    cursor: "pointer",}}   />
                        </div>
                        )
                        :(
                        
                <div className={styles.forListing} key={index}>
                      <p>{element} </p>  
                      <div className={styles.btnContainer2}>
                            {/* <button onClick={()=>{
                                deleteTodo(index)
                            }}><i class="fa-solid fa-delete-left"></i></button> */}

                            {/* <button onClick={()=>editTodo(index)}><i class="fa-solid fa-pen-to-square"></i></button> */}

                                <ButtonComp onclick={()=>{ deleteTodo(index)}} title=<i class="fa-solid fa-delete-left"></i>/>
                                {/* <ButtonComp  onclick={()=>editTodo(index)} title=<i class="fa-solid fa-pen-to-square"></i>/> */}
                                <ButtonComp  onclick={()=>editHandler(index)} title=<i class="fa-solid fa-pen-to-square"></i>/>

                      </div>
                </div>
)
                })}



        
            </div>
            </div>
        </div>
    </>
  )
}

export default Todo