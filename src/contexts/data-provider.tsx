import { createContext, useEffect, useReducer, type ReactNode } from "react";
import reducer from "../reducer/data-reducer";

interface IDataContext {
    dispatch : React.ActionDispatch<[action: TAction]>,
    state : IDataState
}
const initialState : IDataState = {departments : [], employees : []};
export const DataContext = createContext<IDataContext>({dispatch : () => {}, state : initialState})
const DataProvider = ({children} : {children : ReactNode}) => {
    const [state, dispatch] = useReducer(reducer, initialState)

    useEffect(() => {
        localStorage.setItem('state', JSON.stringify(state));
        const recievedState = localStorage.getItem(JSON.parse('state'));
    }, [state])

    return (
        <DataContext value={{dispatch, state}}>
            {children}
        </DataContext>
    )
}
export default DataProvider;