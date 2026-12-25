import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";


export interface IActiveModalContext {
    activeModal : TModal,
    setActiveModal : Dispatch<SetStateAction<TModal>>
}

export type TModal = {type : 'addD' | 'addE' | 'editE' | 'editD' | 'deleteE' | 'deleteD' | null, selectedId : number | null} ;

export const activeModalContext = createContext<IActiveModalContext>({activeModal : {type : null, selectedId : null}, setActiveModal : () => undefined});

const ModalDepartmentProvider = ({children} : {children : ReactNode}) => {
    const [activeModal, setActiveModal] = useState<TModal>({type : null, selectedId : null})
    
    return (
        <activeModalContext.Provider value={{activeModal, setActiveModal}}>
            {children}
        </activeModalContext.Provider>
    )
}
export default ModalDepartmentProvider