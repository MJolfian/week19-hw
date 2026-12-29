import { configureStore } from "@reduxjs/toolkit";
import departmentReducer from './slices/department-slice'
import employeeReducer from './slices/employee-slice'

export const store = configureStore({
    reducer : {
        department : departmentReducer,
        employee : employeeReducer
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;