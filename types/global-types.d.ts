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
| {type : addD, payload : IDepartment}
| {type : editeD, payload : }
| {type : deleteD, payload : number}
| {type : addE, payload : IEmployee}
| {type : editeE, payload : }
| {type : deleteE, payload : number}