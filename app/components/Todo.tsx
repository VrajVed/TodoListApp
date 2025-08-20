"use client";
import React, { use, useState } from 'react'

const Todo = () => {

    interface todos {
        id: number;
        title: string;
        completed: boolean;
    }

    const [todos, setTodos] = useState<todos[]>([]);
    const [todoName, setTodoName] = useState<string>("");   

    const addTodos = () => {
        const newTodo = {
            id: Math.random(),
            title: todoName,
            completed: false
        }

        setTodos([...todos, newTodo]);
        setTodoName("");
    }

    const deleteTodo = (id: number) => () => {
        const newTodos = todos.filter((todo) => todo.id !== id);
        setTodos(newTodos);
    }

  return (
    <div className='h-full w-full flex justify-center items-center'>
        <div className=''>
            <textarea className='bg-white' value={todoName} onChange={(e) => setTodoName(e.target.value)}/>
            <button onClick={addTodos}>Add Todo</button>
        </div>
        <div className='flex flex-col'>
            {todos.map((todo) => {
                return (
                    <div key={todo.id} className='flex justify-between items-center'>
                        <div className='text-xl'>
                            {todo.title}
                        </div>
                        <div className='text-xl'>
                            {todo.completed ? "Completed" : "Not Completed"}
                        </div>
                        <button onClick={gideleteTodo(todo.id)}>Delete</button>
                    </div>
                )
            })};
        </div>
    </div>
  )
}

export default Todo