import React from 'react'
import { useDispatch } from 'react-redux'
import { createTodo, getAllTodos } from './features/TodoSlice'

const App = () => {
  const dispatch = useDispatch()

  return (
    <div className="flex justify-center items-center min-h-screen gap-4">
      
      <button
        className="bg-black hover:bg-gray-800 text-white font-bold py-2 px-6 rounded"
        onClick={() => dispatch(createTodo({ text: "my todos" }))}
      >
        Click Me
      </button>

      <button
        className="bg-black hover:bg-gray-800 text-white font-bold py-2 px-6 rounded"
        onClick={() => dispatch(getAllTodos())}
      >
        Get All TODOS
      </button>

    </div>
  )
}

export default App
