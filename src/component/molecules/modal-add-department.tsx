
import { FaBuilding } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import type { TModal } from "../../contexts/modal-department-provider.tsx";
import { useContext, type Dispatch, type SetStateAction } from "react";
import type React from "react";
import { useForm } from "react-hook-form";
import { modalAddDepartmentValidationSchema, type TModalAddDepartmentFormValues } from "../../validation/modal-add-validation.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { DataContext } from "../../contexts/data-provider.tsx";

export interface IAddModal {
  setActiveModal : Dispatch<SetStateAction<TModal>>
}

const ModalDepartmentAdd : React.FC<IAddModal> = ({setActiveModal}) => {

  const {register, handleSubmit, formState : {errors}} = useForm<TModalAddDepartmentFormValues>({
    resolver : zodResolver(modalAddDepartmentValidationSchema)
  });
  const {dispatch} = useContext(DataContext)

  function onSubmit (data : TModalAddDepartmentFormValues) {
    console.log(data);
    dispatch({type : "addD", payload : data.name})
    setActiveModal({type : null, selectedId : null});
    
  }
  
  return (
    <section className="fixed inset-0 z-50 flex h-dvh w-screen items-center justify-center bg-black/40 px-5 backdrop-blur-sm" onClick={() => setActiveModal({type : null, selectedId : null})}>
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl" onClick={event => event.stopPropagation()}>

        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-full bg-blue-100">
              <FaBuilding className="text-xl text-blue-600" />
            </div>

            <h4 className="text-lg font-bold text-gray-800">
              Add Department
            </h4>
          </div>

          <button className="rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700">
            <IoClose className="text-2xl" onClick={() => setActiveModal({type : null, selectedId : null})}/>
          </button>
        </div>

        {/* Input */}
        <form id="add-department-modal" className="mb-6" onSubmit={handleSubmit(onSubmit)}>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Department Name
          </label>

          <input {...register('name')}
            type="text"
            placeholder="Enter department name..."
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
          {errors.name && <p className="text-xs text-red-500 ml-1">{errors.name.message}</p>}
        </form>

        {/* Buttons */}
        <div className="flex gap-3">
          <button type="submit" form="add-department-modal" className="grow rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 active:scale-95">
            Add Department
          </button>

          <button className="grow rounded-lg border border-gray-300 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-100 active:scale-95" onClick={() => setActiveModal({type : null, selectedId : null})}>
            Cancel
          </button>
        </div>

      </div>
    </section>
  );
};

export default ModalDepartmentAdd;