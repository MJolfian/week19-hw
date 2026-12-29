import { createContext, useEffect, useReducer, type ReactNode } from "react";
import reducer from "../reducer/data-reducer";

interface IDataContext {
    dispatch : React.ActionDispatch<[action: TAction]>,
    state : IDataState
}

const initialState : IDataState = {departments : [], employees : []};

export const DataContext = createContext<IDataContext>({dispatch : () => {}, state : initialState})

const DataProvider = ({children} : {children : ReactNode}) => {
    
    const [state, dispatch] = useReducer(reducer, initialState, initial => {
        const savedState = localStorage.getItem('departments-employees-data');
        try {
         return savedState ? JSON.parse(savedState) : initial;   // or : JSON.parse(savedState) as IDataState
        } catch (error) {
            console.log(error);
            return initial;
        }
    })

    useEffect(() => {
        localStorage.setItem('departments-employees-data', JSON.stringify(state));
    }, [state])

    return (
        <DataContext value={{dispatch, state}}>
            {children}
        </DataContext>
    )
}
export default DataProvider;