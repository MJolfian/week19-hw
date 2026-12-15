import { createContext, useState, type ReactNode } from "react";
import type { TabName } from "../component/atoms/tab";

export interface ITabNameContext {
    activeTab : TabName,
    setActiveTab : (tab:TabName) => void
    }

export const TabNameContext = createContext<ITabNameContext>({activeTab : 'departments', setActiveTab : () => undefined});

export default function TabNameProvider ({children} : {children : ReactNode}) {
    const [activeTab, setActiveTab] = useState<TabName>('departments');
    return (
        <TabNameContext.Provider value={{activeTab, setActiveTab}}>
            {children}
        </TabNameContext.Provider>
    )
}