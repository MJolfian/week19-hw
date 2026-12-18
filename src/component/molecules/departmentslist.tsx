import { useContext, useState } from "react";
import { FaEdit, FaRegTrashAlt } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa6";
import ModalDepartmentDelete from "./modal-delete-department";
import ModalDepartmentAdd from "./modal-add-department";
import { activeModalContext } from "../../contexts/modal-department-provider";



export default function DepartmentsList () {

    const [selectedDepartmentId, setSelectedDepartmentId] = useState<number[]>([]);
    const {activeModal, setActiveModal} = useContext(activeModalContext)
    


    const departments: IDepartment[] = [
    { id: 1, name: "Health & Safety" },
    { id: 2, name: "IT" },
    { id: 3, name: "Finance" },
  ];

  const employees: IEmployee[] = [
    { id: 1, name: "Ali", email: "ali@gmail.com", departmentId: 1 },
    { id: 2, name: "Reza", email: "reza@gmail.com", departmentId: 2 },
    { id: 3, name: "Sara", email: "sara@gmail.com", departmentId: 1 },
    { id: 4, name: "Amir", email: "amir@gmail.com", departmentId: 3 },
  ];

  function specifyDepartmentName (id : number) {
    switch (id) {
        case 1:
            return 'Health & Safety'
            break;
        case 2:
            return 'IT'
            break;
        case 3:
            return 'Finance'
            break;
        default:
            return undefined
    }
  }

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
  console.log(selectedDepartmentId);
  
    return (
    <>
        {
            departments.map(item => (
                <section className="pt-5">
            <div key={item.id} className="flex items-center tracking-wide border border-gray-300 mt-1 py-5 px-2 hover:shadow-xl rounded-xl" onClick={() => specifySelectedDepartmentId(item.id)}>
                <p className="flex-1 font-semibold">{item.name}</p>
                <span className="text-sm flex-1">Employee Count: {employees.filter(emp => emp.departmentId === item.id).length}</span>
                <FaEdit className="text-xl cursor-pointer mr-2" onClick={() => setActiveModal('editD')}/>
                <FaRegTrashAlt className="text-xl cursor-pointer mr-2" onClick={() => setActiveModal('deleteD')}/>
                <FaChevronDown className={`transition-transform duration-300 ${selectedDepartmentId.includes(item.id) ? "rotate-180" : ""}` }/>
            </div>
            <div className={`${selectedDepartmentId.includes(item.id) ? 'block' : 'hidden'} w-9/10 mx-auto bg-cyan-800 px-2 pb-2 pt-4`}>
                {
                employees
                    .filter(emp => emp.departmentId === item.id)
                    .map(emp => <div key={emp.id} className="flex items-center bg-white border border-gray-300 mt-1 py-5 px-2 hover:border-gray-800 rounded-xl">
                    <p className="flex-2 font-semibold ml-1 tracking-wide">{emp.name}</p>
                    <span className="flex-3 text-sm">department: {specifyDepartmentName(emp.departmentId)}</span>
                    <span className="flex-3 text-sm">email: {(emp.email)}</span>
                    <FaEdit className="text-xl cursor-pointer mr-2"/>
                    <FaRegTrashAlt className="text-xl cursor-pointer mr-1"/>
                </div>)
                }
            </div>
        </section>
            ))
        }
        {activeModal === 'deleteD' && <ModalDepartmentDelete setActiveModal={setActiveModal}/>}
        {(activeModal === 'addD' || activeModal === 'editD') && <ModalDepartmentAdd setActiveModal={setActiveModal}/>}
    </>
    )
}