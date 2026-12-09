import { FaPlus } from "react-icons/fa6";

const PlusBtn = () => {
    return (
        <span className="group bg-cyan-50 border border-cyan-800 p-2 rounded-lg cursor-pointer hover:bg-cyan-800 hover:text-white transition-all duration-300">
            <FaPlus className="transition-transform duration-300 group-hover:rotate-180"/>
        </span>
    )
}
export default PlusBtn;