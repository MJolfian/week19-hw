import { FaEdit, FaRegTrashAlt } from "react-icons/fa";
import ModalEmployeeAdd from "./modal-add-employee";
import { useContext } from "react";
import { activeModalContext } from "../../contexts/modal-department-provider";

export default function EmployeesList () {

    const employees: IEmployee[] = [
    { id: 1, name: "Ali", email: "ali@gmail.com", departmentId: 1 },
    { id: 2, name: "Reza", email: "reza@gmail.com", departmentId: 2 },
    { id: 3, name: "Sara", email: "sara@gmail.com", departmentId: 1 },
    { id: 4, name: "Amir", email: "amir@gmail.com", departmentId: 3 },
  ];

  const {activeModal} = useContext(activeModalContext)

    return (
        <section className="border border-red-600">
            {employees.map(emp => <div key={emp.id} className="flex items-center bg-white border border-gray-300 mt-1 py-5 px-2 hover:border-gray-800 rounded-xl">
                    <p className="grow font-semibold">{emp.name}</p>
                    <FaEdit className="text-xl cursor-pointer mr-2"/>
                    <FaRegTrashAlt className="text-xl cursor-pointer mr-1"/>
                </div>
            )}
            {activeModal === 'addE' && <ModalEmployeeAdd/>}
        </section>
    )
}