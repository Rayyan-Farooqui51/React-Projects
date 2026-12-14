import { useEffect, useState } from "react";
import { TodoProvider } from "./contexts";
import {TodoForm, TodoItem} from "./components";


function App(){

    const [todos, setTodos] = useState([]);
    const [error, setError] = useState("");


    const addTodo = (todo) => {
        todo.todo.trim().length !== 0 ? setTodos((prevTodos) => [ {id:Date.now(),...todo}, ...prevTodos] ) : genAlert();
        return
    }

    const genAlert = () => {
        setError("Invalid Input")

        setTimeout(()=>{
            setError("");
        },2000);


    }

    const updateTodo = (id,todo) => {
        setTodos((prevTodos) => prevTodos.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo)))
    }

    const deleteTodo = (id) => {
        setTodos((prevTodos) => prevTodos.filter((prevTodo) => prevTodo.id !== id))
    }

    const toggleComplete = (id) => {
        setTodos((prevTodos) => prevTodos.map((prevTodo) => prevTodo.id === id ? {...prevTodo,completed: !prevTodo.completed} : prevTodo))
    }

    useEffect(() => {
        const todos = JSON.parse(localStorage.getItem("todos"));

        if (todos && todos.length > 0) {
            setTodos(todos);
        }
    },[])

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos))
    },[todos])

    return(
        <TodoProvider value={{todos, addTodo, deleteTodo, updateTodo, toggleComplete}}>
        
            <div className="bg-[#172842] min-h-screen py-8">

                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
    
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
    
                    <div className="mb-4">
                        <div className="mb-4">
                            <TodoForm /> 
                            {error && (
                                <div className="mt-2 text-red-400">
                                    {error}
                                </div>
                            )}
                        </div>
                    </div>
    
                    <div className="flex flex-wrap gap-y-3">
                        {todos.map((todo) => (
                            <div className="w-full" key={todo.id}>
                                <TodoItem todo={todo}/>
                            </div>
                        ))}
                    </div>
    
                </div>
    
            </div>

        </TodoProvider>
    );

}

export default App;