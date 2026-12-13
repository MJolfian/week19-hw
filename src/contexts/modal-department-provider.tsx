import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";


interface IModalDepartmentContext {
    activeModal : TModal,
    setActiveModal : Dispatch<SetStateAction<TModal>>
}

export type TModal = 'addD' | 'addE' | 'edit' | 'delete' | null ;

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