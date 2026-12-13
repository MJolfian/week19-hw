import { createContext, useState, type ReactNode } from "react";


interface IModalDepartmentContext {
    activeModal : TModal,
    setActiveModal : (modal:TModal) => void
}

export type TModal = 'add' | 'edit' | 'delete' | null ;

export const ModalDepartmentContext = createContext<IModalDepartmentContext>({activeModal : null, setActiveModal : () => undefined});

const ModalDepartmentProvider = ({children} : {children : ReactNode}) => {
    const [activeModal, setActiveModal] = useState<TModal>(null)
    return (
        <ModalDepartmentContext.Provider value={{activeModal, setActiveModal}}>
            {children}
        </ModalDepartmentContext.Provider>
    )
}
export default ModalDepartmentProvider