import React from 'react'

export default function TodoCard(props) {
    const { children, handleDeleteTodo, index, handleEditTodo } = props
    return (
        <li className='todoItem'>
            {children}
            <div className="actionsContainer">
                <button onClick={() => {
                    handleEditTodo(index)
                }}> <h3>🔙</h3> </button>
                <button onClick={()=>{
                    handleDeleteTodo(index)
                }}> <h3>🗑️</h3> </button>
            </div>
        </li>
    )
}