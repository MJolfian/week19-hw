import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const nextId = (item : {id : number}[]) => Math.max(0, ...item.map(d => d.id)) + 1
const initialState : IDepartment[] = [];

const departmentSlice = createSlice({
    name : 'department',
    initialState,
    reducers : {
        addD : (state, action : PayloadAction<Omit<IDepartment, 'id'>>) => {
            state.push({...action.payload, id : nextId(state)})
        

            // return [...state, {name : action.payload.name, id : nextId(state)}] // or:
            // return [...state, {...action.payload, id : nextId(state)}]
        },
        editD (state, action : PayloadAction<IDepartment>) {
            return state.map(d => d.id !== action.payload.id ? d : action.payload); // or: 👇
            // return [...state.map(d => d.id !== action.payload.id ? d : action.payload)]
            },
        deleteD : (state, action : PayloadAction<number>) => state.filter(d => d.id !== action.payload)
    }
})

export const {addD, editD, deleteD} = departmentSlice.actions;
export default departmentSlice.reducer;