interface IDepartment {
    id : number,
    name : string
}

interface IEmployee {
    name : string,
    email : string,
    departmentId : number,
    id : number
}

interface IDataState {
    departments : IDepartment[],
    employees : IEmployee[]
}
type TAction =
| {type : 'addD', payload : Omit<IDepartment, 'id'>}
| {type : 'editD', payload : IDepartment}
| {type : 'deleteD', payload : number | null}  // is null nessessary for here???
| {type : 'addE', payload : Omit<IEmployee, 'id'>}
| {type : 'editE', payload : IEmployee}
| {type : 'deleteE', payload : number}