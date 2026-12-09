import { useContext } from "react"
import Tab from "../atoms/tab";
import { TabNameContext, type ITabNameContext } from "../../contexts/tab-name-provider";


const Header = () => {
    const {activeTab, setActiveTab} = useContext<ITabNameContext>(TabNameContext);

    return (
        <header className="mt-10 flex border-b-3 border-cyan-800 gap-x-2">
            <Tab name="departments" activeTab={activeTab} onSelected={setActiveTab}/>
            <Tab name="employees" activeTab={activeTab} onSelected={setActiveTab}/>
        </header>
    )
}
export default Header;