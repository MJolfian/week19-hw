import { useContext } from "react";
import { TabNameContext } from "../../contexts/tab-name-provider";
import PlusBtn from "../atoms/plusebtn";
import DepartmentsList from "../molecules/departmentslist";
import { activeModalContext } from "../../contexts/modal-department-provider";
import Employees from "../organisms/employees";
import SearchProvider from "../../contexts/search-provider";

const Main = () => {
    const {setActiveModal} = useContext(activeModalContext)
    const {activeTab} = useContext(TabNameContext)

    function handleClick () {
        if (activeTab === "departments") setActiveModal({type : 'addD', selectedId : null})
            else setActiveModal({type : 'addE', selectedId : null})
    }
    
    return (
        <main>
            <section className="mt-2 flex items-center justify-between">
                <h1 className="text-xl font-semibold">{activeTab === 'departments' ? 'Departments List' : 'Employees List'}</h1>
                <PlusBtn onClick={handleClick}/>
            </section>
            <SearchProvider>
            {activeTab === 'departments' ? <DepartmentsList/> : <Employees/>}
            </SearchProvider>
        </main>
    )
}
export default Main;