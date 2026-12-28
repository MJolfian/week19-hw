import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const nextId = (item : {id : number}[]) => Math.max(0, ...item.map(d => d.id)) + 1
const initialState : IDepartment[] = [];

const departmentSlice = createSlice({
    name : 'department',
    initialState,
    reducers : {
        addDepartment : (state : IDepartment[], action : PayloadAction<Omit<IDepartment, 'id'>>) => {
            state.push({...action.payload, id : nextId(state)})
        },

            // return [...state, {name : action.payload.name, id : nextId(state)}] // or:
            // return [...state, {...action.payload, id : nextId(state)}]
        // },
        editDepartment (state : IDepartment[], action : PayloadAction<IDepartment>) {
            return [...state.map(d => d.id !== action.payload.id ? d : action.payload)]
            },
        // deleteDepartment : (state : IDepartment[], action : PayloadAction<number>) => [...state, state.filter(d => d.id !== action.payload), employees : state.employees.filter(e => e.departmentId !== action.payload)]
    }
})

export const {addDepartment, editDepartment} = departmentSlice.actions;
export default departmentSlice.reducer;