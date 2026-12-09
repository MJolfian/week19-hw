import { FaEdit, FaRegTrashAlt } from "react-icons/fa";

export default function DepartmentsList () {
    return (
        <section className="pt-5">
            <div className="flex items-center border border-gray-300 mt-1 py-5 px-2 hover:shadow-xl rounded-xl">
                <p className="grow font-semibold">Health & Safety</p>
                <FaEdit className="text-xl cursor-pointer mr-2"/>
                <FaRegTrashAlt className="text-xl cursor-pointer mr-1"/>
            </div>
        </section>
    )
}