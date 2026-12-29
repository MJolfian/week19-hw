
import type React from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import { IoWarningOutline } from "react-icons/io5";
import { activeModalContext, type TModal } from "../../contexts/modal-department-provider.tsx";
import { useContext, type Dispatch, type SetStateAction } from "react";
import { DataContext } from "../../contexts/data-provider.tsx";
import { useAppDispatch } from "../../redux/hooks.ts";

export interface IDeleteModal {
  setActiveModal : Dispatch<SetStateAction<TModal>>
}

const ModalDepartmentDelete : React.FC<IDeleteModal> = ({setActiveModal}) => {
  const {dispatch} = useContext(DataContext);
  // const dispatch = useAppDispatch();
  const {activeModal} = useContext(activeModalContext);
  return (
    <section className="fixed inset-0 z-50 flex h-dvh w-screen items-center justify-center bg-black/40 px-5 backdrop-blur-sm" onClick={() => setActiveModal({type : null, selectedId : null})}>
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>

        {/* Icon */}
        <div className="mb-4 flex justify-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-red-100">
            <IoWarningOutline className="text-3xl text-red-600" />
          </div>
        </div>

        {/* Title and description */}
        <div className="mb-6 text-center">
          <h4 className="mb-2 text-lg font-bold text-gray-800">
            Delete Department?
          </h4>

          <p className="text-sm leading-6 text-gray-500">
            Are you sure you want to delete this department?
            All employees in this department will also be deleted.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="flex grow items-center justify-center gap-2 rounded-lg bg-red-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 active:scale-95 cursor-pointer" onClick={() => {
            if (activeModal.selectedId === null) return;
            dispatch({type : 'deleteD', payload : activeModal.selectedId})
            setActiveModal({type : null, selectedId : null})
          }}>
            <FaRegTrashAlt/>
            Delete
          </button>

          <button className="grow rounded-lg border border-gray-300 bg-white py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-100 active:scale-95 cursor-pointer" onClick={() => setActiveModal({type : null, selectedId : null})}>
            Cancel
          </button>
        </div>

      </div>
    </section>
  );
};

export default ModalDepartmentDelete;