import { FaPlus } from "react-icons/fa6";
import { ModalDepartmentContext } from "../../contexts/modal-department-provider";
import { useContext } from "react";

const PlusBtn = () => {
    const {setActiveModal} = useContext(ModalDepartmentContext)
    return (
        <span className="group bg-cyan-50 border border-cyan-800 p-2 rounded-lg cursor-pointer hover:bg-cyan-800 hover:text-white transition-all duration-300" onClick={() => setActiveModal('add')}>
            <FaPlus className="transition-transform duration-300 group-hover:rotate-180"/>
        </span>
    )
}
export default PlusBtn;