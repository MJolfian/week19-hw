import { FaEdit, FaRegTrashAlt } from "react-icons/fa";
import ModalEmployeeAdd from "./modal-add-employee";
import { useContext } from "react";
import { activeModalContext } from "../../contexts/modal-department-provider";
import ModalEmployeeDelete from "./modal-delete-employee";
import { FilterContext } from "../../contexts/search-provider";
import { useAppSelector } from "../../redux/hooks";

export default function EmployeesList () {

//   const {state} = useContext(DataContext)
  const employee = useAppSelector(state => state.employee)
  const department = useAppSelector(state => state.department)
  const {activeModal, setActiveModal} = useContext(activeModalContext)
  const {filter} = useContext(FilterContext);
  
  const filteredEmp = employee.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(filter.search.toLowerCase()) || emp.email.toLowerCase().includes(filter.search.toLowerCase());
    const matchesDepartment = filter.department === 0 || filter.department === emp.departmentId;
    return matchesDepartment && matchesSearch;
  })

    return (
        <section className="mt-10">
            {filteredEmp.map(emp => <div key={emp.id} className="grid grid-cols-2 max-sm:gap-y-1.5 sm:flex flex-wrap items-center bg-white border border-gray-300 mt-1 py-5 px-2 hover:border-gray-800 rounded-xl">
                    <p className="flex-2 font-semibold ml-1 tracking-wide">{emp.name}</p>
                    <span className="col-span-2 flex-3 text-sm">department: {department.find(dep => dep.id === emp.departmentId)?.name ?? 'Unknown'}</span>
                    <span className="col-span-2 flex-3 text-sm">email: {(emp.email)}</span>
                    <div className="col-start-2 row-start-1 flex justify-end">
                        <FaEdit className="text-xl cursor-pointer mr-2" onClick={() => setActiveModal({type : "editE", selectedId : emp.id})}/>
                        <FaRegTrashAlt className="text-xl cursor-pointer mr-1" onClick={() => setActiveModal({type : "deleteE", selectedId : emp.id})}/>
                    </div>
                </div>
            )}
            {(activeModal.type === 'addE' || activeModal.type === 'editE') && <ModalEmployeeAdd/>}
            {(activeModal.type === 'deleteE') && <ModalEmployeeDelete setActiveModal={setActiveModal} activeModal={activeModal}/>}
        </section>
    )
}