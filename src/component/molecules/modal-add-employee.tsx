
import { useContext } from "react";
import { FaUserPlus } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { activeModalContext } from "../../contexts/modal-department-provider";
import { useForm } from "react-hook-form";
import type { TModalAddEmployeeFormValues } from "../../validation/modal-add-employee-validation";

const ModalEmployeeAdd = () => {
  
  const {register, handleSubmit} = useForm<TModalAddEmployeeFormValues>();
  const {setActiveModal} = useContext(activeModalContext);

  function onSubmit (data : TModalAddEmployeeFormValues) {

  }

  return (
    <section className="fixed inset-0 z-50 flex h-dvh w-screen items-center justify-center bg-black/40 px-5 backdrop-blur-sm" onClick={() => setActiveModal(null)}>
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl" onClick={event => event.stopPropagation()}>

        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-full bg-blue-100">
              <FaUserPlus className="text-xl text-blue-600" />
            </div>

            <h4 className="text-lg font-bold text-gray-800">
              Add Employee
            </h4>
          </div>

          <button className="rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700" onClick={() => setActiveModal(null)}>
            <IoClose className="text-2xl" />
          </button>
        </div>

        {/* Inputs */}
        <form id="modal-add-employee-form" className="mb-6 flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Full Name
            </label>

            <input {...register('name')}
              type="text"
              placeholder="Enter employee name..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input {...register('email')}
              type="email"
              placeholder="example@email.com"
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Department
            </label>

            <select {...register('email')}
              defaultValue=""
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="" disabled>
                Select a department
              </option>
              <option value="1">Health & Safety</option>
              <option value="2">IT</option>
              <option value="3">Finance</option>
            </select>
          </div>

        </form>

        {/* Buttons */}
        <div className="flex gap-3">
          <button type="submit" form="modal-add-employee-form" className="grow rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 active:scale-95">
            Add Employee
          </button>

          <button className="grow rounded-lg border border-gray-300 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-100 active:scale-95" onClick={() => setActiveModal(null)}>
            Cancel
          </button>
        </div>

      </div>
    </section>
  );
};

export default ModalEmployeeAdd;