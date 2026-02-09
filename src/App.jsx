import { useState } from 'react';
import './App.css';
import supabase from './supabase-client';

function App() {
    const [todoList, setTodoList] = useState([]);
    const [newTodo, setNewTodo] = useState('');

    //Create Todo
    const addTodo = async () => {
        const newTodoData = {
            name: newTodo,
            isCompleted: false,
        };

        const { data, error } = await supabase
            .from('TodoList')
            .insert([newTodo])
            .select()
            .single();

        if (error) {
            console.log('Errr adding todo', error);
        } else if (data) {
            setTodoList((prev) => [...prev, data]);
            setNewTodo('');
        }
    };

    return (
        <div>
            <h1>Todo List</h1>
            <div>
                <input
                    type='text'
                    placeholder='New Todo...'
                    onChange={(e) => setNewTodo(e.target.value)}
                />
                <button onClick={addTodo}>Add Todo Item</button>
            </div>
            <ul></ul>
        </div>
    );
}

export default App;
