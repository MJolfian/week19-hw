import { useContext } from "react";
import { TabNameContext } from "../../contexts/tab-name-provider";
import PlusBtn from "../atoms/plusebtn";
import DepartmentsList from "../molecules/departmentslist";

const Departments = () => {
    
    const {activeTab} = useContext(TabNameContext)
    return (
        <main>
            <section className="mt-2 flex items-center justify-between">
                <h1 className="text-xl font-semibold">{activeTab === 'departments' ? 'Departments List' : 'Employees List'}</h1>
                <PlusBtn/>
            </section>
            <DepartmentsList/>
        </main>
    )
}
export default Departments;