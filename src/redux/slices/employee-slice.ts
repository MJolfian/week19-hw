import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { deleteD } from "./department-slice";

const initialState : IEmployee[] = [];
const nextId = (item : {id : number}[]) => Math.max(0, ...item.map(d => d.id)) + 1


const employeeSlice = createSlice({
    name : 'employee',
    initialState,
    reducers : {
        addE : (state, action : PayloadAction<Omit<IEmployee, 'id'>>) => [...state, {id : nextId(state), ...action.payload}],
        editE : (state, action : PayloadAction<IEmployee>) => state.map(e => e.id === action.payload.id ?  action.payload : e),
        deleteE : (state, action : PayloadAction<number>) => state.filter(e => e.id !== action.payload)
    },
    extraReducers : builder => builder.addCase(deleteD, (state, action) => state.filter(e => e.departmentId !== action.payload))
    })

    export const {addE, editE, deleteE} = employeeSlice.actions;
    export default employeeSlice.reducer;