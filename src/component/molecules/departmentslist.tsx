import { useContext, useState } from "react";
import { FaEdit, FaRegTrashAlt } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa6";
import ModalDepartmentDelete from "./modal-delete-department";
import ModalDepartmentAdd from "./modal-add-department";
import { activeModalContext } from "../../contexts/modal-department-provider";
import ModalEmployeeAdd from "./modal-add-employee";
import ModalEmployeeDelete from "./modal-delete-employee";
import { useAppSelector } from "../../redux/hooks";



export default function DepartmentsList () {

    const [selectedDepartmentId, setSelectedDepartmentId] = useState<number[]>([]);
    const {activeModal, setActiveModal} = useContext(activeModalContext);
    // const {state} = useContext(DataContext)

    const department = useAppSelector(state => state.department)
    const employee = useAppSelector(state => state.employee)

  function specifySelectedDepartmentId (id : number) {

    setSelectedDepartmentId(prev => {
        if(prev.includes(id)){
            // const index = prev.indexOf(id); prev.splice(index,1); return prev;
            // or the better way is: 👇
            return prev.filter(item => item !== id)
        }
        return [...prev, id]; // or:  return [...selectedDepartmentId, id]
    })
    }
  
    return (
    <>
        {
            department.map(item => (
                <section key={item.id} className="pt-5">
            <div className="flex items-center tracking-wide border border-gray-300 mt-1 py-5 px-2 hover:shadow-xl rounded-xl" onClick={() => specifySelectedDepartmentId(item.id)}>
                <p className="flex-1 font-semibold">{item.name}</p>
                <span className="text-sm flex-1">Employee Count: {employee.filter(emp => emp.departmentId === item.id).length}</span>
                <FaEdit className="text-xl cursor-pointer mr-2" onClick={event => {
                    event.stopPropagation();
                    setActiveModal({type : 'editD', selectedId : item.id})}
                }/>
                <FaRegTrashAlt className="text-xl cursor-pointer mr-2" onClick={event => {
                    event.stopPropagation();
                    setActiveModal({type : 'deleteD', selectedId : item.id})}
                }/>
                <FaChevronDown className={`transition-transform duration-300 ${selectedDepartmentId.includes(item.id) ? "rotate-180" : ""}` }/>
            </div>
            <div className={`${selectedDepartmentId.includes(item.id) ? 'block' : 'hidden'} w-9/10 mx-auto bg-cyan-800 px-2 pb-2 pt-4`}>
                {
                employee
                    .filter(emp => emp.departmentId === item.id)
                    .map(emp => <div key={emp.id} className="grid grid-cols-2 max-sm:gap-y-1.5 sm:flex items-center bg-white border border-gray-300 mt-1 py-5 px-2 hover:border-gray-800 rounded-xl">
                    <p className="flex-2 font-semibold ml-1 tracking-wide">{emp.name}</p>
                    <span className="col-span-2 flex-3 text-sm">department: {department.find(dep => dep.id === emp.departmentId)?.name ?? 'Unknown'}</span>
                    <span className="col-span-2 flex-3 text-sm">email: {(emp.email)}</span>
                    <div className="col-start-2 row-start-1 flex justify-end">
                        <FaEdit className="text-xl cursor-pointer mr-2" onClick={() => setActiveModal({type : "editE", selectedId : emp.id})}/>
                        <FaRegTrashAlt className="text-xl cursor-pointer mr-1" onClick={() => setActiveModal({type : "deleteE", selectedId : emp.id})}/>
                    </div>
                </div>)
                }
            </div>
        </section>
            ))
        }
        {activeModal.type === 'deleteD' && <ModalDepartmentDelete setActiveModal={setActiveModal}/>}
        {(activeModal.type === 'addD' || activeModal.type === 'editD') && <ModalDepartmentAdd activeModalProps={{activeModal : activeModal, setActiveModal : setActiveModal}}/>}
        {(activeModal.type === 'addE' || activeModal.type === 'editE') && <ModalEmployeeAdd/>}
        {(activeModal.type === 'deleteE') && <ModalEmployeeDelete setActiveModal={setActiveModal} activeModal={activeModal}/>}
    </>
    )
}