import { createSlice } from "@reduxjs/toolkit";

const nextId = (item : {id : number}[]) => Math.max(0, ...item.map(d => d.id)) + 1
const initialState = {id : 0, name : ''}

const departmentSlice = createSlice({
    name : 'department',
    initialState,
    reducers : {
        addDepartment : (state, action) => {
            return {...state, departments : [...state.departments, {name : action.payload.name, id : nextId(state.departments)}]}
        },
        editDepartment (state, action) {
            return {...state, departments : state.departments.map(d => d.id !== action.payload.id ? d : action.payload)}
        },
        deleteDepartment : (state, action) => {...state, departments : state.departments.filter(d => d.id !== action.payload), employees : state.employees.filter(e => e.departmentId !== action.payload)}
    }
})

export {addDepartment, editDepartment, deleteDepartment} = departmentSlice.actions;
export default departmentSlice.reducer;