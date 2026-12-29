import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState : IEmployee[] = [];
const nextId = (item : {id : number}[]) => Math.max(0, ...item.map(d => d.id)) + 1


const employeeSlice = createSlice({
    name : 'employee',
    initialState,
    reducers : {
        addE : (state, action : PayloadAction<Omit<IEmployee, 'id'>>) => [...state, {id : nextId(state), ...action.payload}],
        deleteE : (state, action : PayloadAction<number>) => state.filter(e => e.id !== action.payload)
    }
    })

    export const {addE, deleteE} = employeeSlice.actions;
    export default employeeSlice.reducer;