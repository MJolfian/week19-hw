import { useContext } from "react";
import { TabNameContext } from "../../contexts/tab-name-provider";
import PlusBtn from "../atoms/plusebtn";
import DepartmentsList from "../molecules/departmentslist";
import { ModalDepartmentContext } from "../../contexts/modal-department-provider";
import Employees from "../molecules/employees-form";

const Departments = () => {
    const {setActiveModal} = useContext(ModalDepartmentContext)
    const {activeTab} = useContext(TabNameContext)

    function handleClick () {
        if (activeTab === "departments") setActiveModal('addD')
            else setActiveModal('addE')
    }
    return (
        <main>
            <section className="mt-2 flex items-center justify-between">
                <h1 className="text-xl font-semibold">{activeTab === 'departments' ? 'Departments List' : 'Employees List'}</h1>
                <PlusBtn onClick={handleClick}/>
            </section>
            {activeTab === 'departments' ? <DepartmentsList/> : <Employees/>}
        </main>
    )
}
export default Departments;