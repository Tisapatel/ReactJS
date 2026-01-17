import { createAsyncThunk, createSlice, isRejectedWithValue } from "@reduxjs/toolkit";
import apiInstance from "../api/apiInstance";

export const createTodo = createAsyncThunk('todos/createTodo',async(todos,{rejectWithValue})=>{
    try {

        let response = await apiInstance.post('todos.json',todos);
        return {...todos,id:response.data.name};
        
    } catch (error) {

        return rejectWithValue({error:error.message});
        
    }
});
export const getAllTodos = createAsyncThunk('todos/getAllTodos',async(_,{rejectWithValue})=>{
    try {
        let response = await apiInstance.get('/todos.json');
        return response;
    } catch (error) {
        
        return rejectWithValue({error:error.message});
    }
}
);

const todoSlice = createSlice({
    name : "todos",
    initialState :{
        todos : [

        ]
    },
    reducers :{

    },
    extraReducers :(builder)=>{
        // create Todos 
        builder.addCase(createTodo.fulfilled,(state,action)=>{
         console.log(action.payload);
        })

        //Get All Todos
         builder.addCase(getAllTodos.fulfilled,(state,action)=>{
         console.log(action.payload);
        })
       

    }

})
export default todoSlice.reducer;