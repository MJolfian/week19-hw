import { FaEdit, FaRegTrashAlt } from "react-icons/fa";
import ModalEmployeeAdd from "./modal-add-employee";
import { useContext } from "react";
import { activeModalContext } from "../../contexts/modal-department-provider";
import ModalEmployeeDelete from "./modal-delete-employee";
import { FilterContext } from "../../contexts/search-provider";

export default function EmployeesList () {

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

  const {activeModal, setActiveModal} = useContext(activeModalContext)
  const {filter} = useContext(FilterContext);
  const filteredEmp = employees.filter(emp => {
    const machesSearch = emp.name.toLowerCase().includes(filter.search.toLowerCase()) || emp.email.toLowerCase().includes(filter.search.toLowerCase());
    const matchesDepartment = filter.department === 0 || filter.department === emp.departmentId;
    return matchesDepartment && machesSearch;
  })

    return (
        <section className="mt-10">
            {filteredEmp.map(emp => <div key={emp.id} className="flex items-center bg-white border border-gray-300 mt-1 py-5 px-2 hover:border-gray-800 rounded-xl">
                    <p className="flex-2 font-semibold ml-1 tracking-wide">{emp.name}</p>
                    <span className="flex-3 text-sm">department: {specifyDepartmentName(emp.departmentId)}</span>
                    <span className="flex-3 text-sm">email: {(emp.email)}</span>
                    <FaEdit className="text-xl cursor-pointer mr-2" onClick={() => setActiveModal("editE")}/>
                    <FaRegTrashAlt className="text-xl cursor-pointer mr-1" onClick={() => setActiveModal("deleteE")}/>
                </div>
            )}
            {(activeModal === 'addE' || activeModal === 'editE') && <ModalEmployeeAdd/>}
            {(activeModal === 'deleteE') && <ModalEmployeeDelete setActiveModal={setActiveModal}/>}
        </section>
    )
}