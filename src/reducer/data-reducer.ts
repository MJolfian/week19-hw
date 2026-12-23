const reducer = (state : IDataState, action : TAction) => {
    const id = 0;
    switch (action.type) {
        case 'addD' :
            return {...state, departments : [...state.departments, {name : action.payload.name, id : id + 1}]}
        case 'editD' :
            return{}
        case 'deleteD' :
            return {...state, departments : [...state.departments, state.departments.filter(d => d.id !== action.payload)]}
        case 'addE' :
            const empId = 0;
            return {...state, employees : [...state.employees, {id : empId + 1, name : action.payload.name, email : action.payload.email, departmentId : action.payload.departmentId}]}
        case 'editE' :
            return {...state, employees : [...state.employees]}
        case 'deleteE' :
            return {...state, employees : [...state.employees, state.employees.filter(e => e.id !== action.payload)]}
        default:
            throw new Error('unknown action')
    }
}
export default reducer;