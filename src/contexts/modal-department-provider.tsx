import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";


interface IActiveModalContext {
    activeModal : TModal,
    setActiveModal : Dispatch<SetStateAction<TModal>>
}

export type TModal = 'addD' | 'addE' | 'editE' | 'editD' | 'deleteE' | 'deleteD' | null ;

export const activeModalContext = createContext<IActiveModalContext>({activeModal : null, setActiveModal : () => undefined});

const ModalDepartmentProvider = ({children} : {children : ReactNode}) => {
    const [activeModal, setActiveModal] = useState<TModal>(null)
    
    return (
        <activeModalContext.Provider value={{activeModal, setActiveModal}}>
            {children}
        </activeModalContext.Provider>
    )
}
export default ModalDepartmentProvider