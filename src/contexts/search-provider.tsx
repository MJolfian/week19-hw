import { createContext, useState, type ReactNode } from "react";

interface ISearchContext {
    filter : IFilter,
    setFilter : React.Dispatch<React.SetStateAction<IFilter>>
}
interface IFilter {
    search : string,
    department : number
}
export const FilterContext = createContext<ISearchContext>({filter : {search : '', department : 0}, setFilter : () => undefined})
export default function SearchProvider ({children} : {children : ReactNode}) {
    const [filter, setFilter] = useState<IFilter>({search : '', department : 0});
    return (
        <FilterContext.Provider value={{filter, setFilter}}>
            {children}
        </FilterContext.Provider>
    )
}