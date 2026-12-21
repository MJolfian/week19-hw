import { createContext, useState, type ReactNode } from "react";

interface ISearchContext {
    search : string,
    setSearch : React.Dispatch<React.SetStateAction<string>>
}
export const SearchContext = createContext<ISearchContext>({search : '', setSearch : () => undefined})
export default function SearchProvider ({children} : {children : ReactNode}) {
    const [search, setSearch] = useState<string>('');
    return (
        <SearchContext.Provider value={{search, setSearch}}>
            {children}
        </SearchContext.Provider>
    )
}