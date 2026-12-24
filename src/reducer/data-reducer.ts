import { useRef } from "react";

const nextId = (item : {id : number}[]) => Math.max(0, ...item.map(d => d.id)) + 1

const reducer = (state : IDataState, action : TAction) => {
    const id = useRef(0);
    id.current = id.current + 1;
    switch (action.type) {
        case 'addD' :
            return {...state, departments : [...state.departments, {name : action.payload.name, id : nextId(state.departments)}]}
        case 'editD' :
            return{...state, departments : state.departments.map(d => d.id !== action.payload.id ? d : action.payload)}
        case 'deleteD' :
            return {...state, departments : state.departments.filter(d => d.id !== action.payload), employees : state.employees.filter(e => e.departmentId !== action.payload)}
        case 'addE' :
            return {...state, employees : [...state.employees, {id : nextId(state.employees), ...action.payload}]}
        case 'editE' :
            return {...state, employees : state.employees.map(e => e.id !== action.payload.id ? e : action.payload)}
        case 'deleteE' :
            return {...state, employees : state.employees.filter(e => e.id !== action.payload)}
        default:
            throw new Error('unknown action')
    }
}
export default reducer;