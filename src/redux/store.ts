import { configureStore } from "@reduxjs/toolkit";
import departmentReducer from './slices/department-slice'
import employeeReducer from './slices/employee-slice'

// these commented code prevent the type error for department
// type TPreloadedState = {
//   department: IDepartment[];
//   employee: IEmployee[];
// };

// const loadState = (): TPreloadedState | undefined => {
const loadState = () => {
    try {
        const savedState = localStorage.getItem('departments-employees-data');
        if (!savedState) return undefined;
        const parsedState = JSON.parse(savedState);
        if (!Array.isArray(parsedState.department) || !Array.isArray(parsedState.employee)) return undefined;
        return parsedState
    } catch (error) {
        return undefined;
    }
}

export const store = configureStore({
    reducer : {
        department : departmentReducer,
        employee : employeeReducer
    },
    preloadedState : loadState()
})

store.subscribe(() => localStorage.setItem('departments-employees-data', JSON.stringify(store.getState())));

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;