
import { FaBuilding } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import type { IActiveModalContext } from "../../contexts/modal-department-provider.tsx";
import { useContext, useEffect } from "react";
import type React from "react";
import { useForm } from "react-hook-form";
import { modalAddDepartmentValidationSchema, type TModalAddDepartmentFormValues } from "../../validation/modal-add-validation.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { DataContext } from "../../contexts/data-provider.tsx";
import { useAppDispatch, useAppSelector } from "../../redux/hooks.ts";
import { addD } from "../../redux/slices/department-slice.ts";

export interface IAddModal {
  // setActiveModal : Dispatch<SetStateAction<TModal>>,
  activeModalProps : IActiveModalContext
}

const ModalDepartmentAdd : React.FC<IAddModal> = ({activeModalProps}) => { // or: ({ activeModalProps: { setActiveModal, activeModal } })
  // const { setActiveModal, activeModal } = props.activeModalProps;

  const {register, handleSubmit, formState : {errors}, reset} = useForm<TModalAddDepartmentFormValues>({
    resolver : zodResolver(modalAddDepartmentValidationSchema)
  });
  // const {state, dispatch} = useContext(DataContext)
  const department = useAppSelector(state => state.department);
      const dispatch = useAppDispatch();

  function onSubmit (data : TModalAddDepartmentFormValues) {
    if (activeModalProps.activeModal.type === 'editD') {
      if (activeModalProps.activeModal.selectedId === null) return;
      dispatch({type : "editD", payload : {name : data.name, id : activeModalProps.activeModal.selectedId}})
    } else {
      dispatch({type : "addD", payload : data})
      dispatch(addD)
    }
    activeModalProps.setActiveModal({type : null, selectedId : null});
  }

  useEffect(() => {
    if (activeModalProps.activeModal.type === 'editD') {
      reset({name : department.find(item => item.id === activeModalProps.activeModal.selectedId)?.name ?? ''});
    }
  },[activeModalProps.activeModal.type, activeModalProps.activeModal.selectedId, department, reset])
  
  return (
    <section className="fixed inset-0 z-50 flex h-dvh w-screen items-center justify-center bg-black/40 px-5 backdrop-blur-sm" onClick={() => activeModalProps.setActiveModal({type : null, selectedId : null})}>
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl" onClick={event => event.stopPropagation()}>

        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-full bg-blue-100">
              <FaBuilding className="text-xl text-blue-600" />
            </div>

            <h4 className="text-lg font-bold text-gray-800">
              {activeModalProps.activeModal.type === 'editD' ? 'Edit Department' : 'Add Department'}
            </h4>
          </div>

          <button className="rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700" onClick={() => activeModalProps.setActiveModal({type : null, selectedId : null})}>
            <IoClose className="text-2xl"/>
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
            {activeModalProps.activeModal.type === 'editD' ? 'Edit Department' : 'Add Department'}
          </button>

          <button className="grow rounded-lg border border-gray-300 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-100 active:scale-95" onClick={() => activeModalProps.setActiveModal({type : null, selectedId : null})}>
            Cancel
          </button>
        </div>

      </div>
    </section>
  );
};

export default ModalDepartmentAdd;