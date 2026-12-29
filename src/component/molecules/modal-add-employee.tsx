
import { useContext, useEffect } from "react";
import { FaUserPlus } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { activeModalContext } from "../../contexts/modal-department-provider";
import { useForm } from "react-hook-form";
import { modalAddEmployeeValidationSchema, type TEmployeeInput, type TEmployeeOutput } from "../../validation/modal-add-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { addE, editE } from "../../redux/slices/employee-slice";


const ModalEmployeeAdd = () => {
  

const {register, handleSubmit, formState: { errors }, reset} = useForm<TEmployeeInput, any, TEmployeeOutput>({
    resolver: zodResolver(modalAddEmployeeValidationSchema),
    // mode : "onTouched",
    // reValidateMode: 'onChange' // by default is onChange
});
  const {activeModal, setActiveModal} = useContext(activeModalContext);
  // const {state, dispatch} = useContext(DataContext);
  const department = useAppSelector(state => state.department)
  const employee = useAppSelector(state => state.employee)
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (activeModal.type === 'editE') {
      const selectedEmpForEdit = employee.find(emp => emp.id === activeModal.selectedId);
      if (selectedEmpForEdit) {
        reset({name : selectedEmpForEdit.name, email : selectedEmpForEdit.email, departmentId : String(selectedEmpForEdit.departmentId)})
      }
    }
  },[activeModal.selectedId, activeModal.type, employee, reset])

  
  function onSubmit (data : TEmployeeOutput) {
    // console.log('submitted');
    if (activeModal.type === 'editE') {
      if (activeModal.selectedId === null) return;
      dispatch(editE({...data, id : activeModal.selectedId}))
    } else {
      dispatch(addE(data));
    }
    setActiveModal({type : null, selectedId : null})
    // console.log(data.departmentId , typeof data.departmentId);
    
  }

  // console.log(errors);
  
  return (
    <section className="fixed inset-0 z-50 flex h-dvh w-screen items-center justify-center bg-black/40 px-5 backdrop-blur-sm" onClick={() => setActiveModal({type : null, selectedId : null})}>
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl" onClick={event => event.stopPropagation()}>

        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-full bg-blue-100">
              <FaUserPlus className="text-xl text-blue-600" />
            </div>

            <h4 className="text-lg font-bold text-gray-800">
              {activeModal.type === 'editE' ? 'Edit Employee' : 'Add Employee'}
            </h4>
          </div>

          <button className="rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700" onClick={() => setActiveModal({type : null, selectedId : null})}>
            <IoClose className="text-2xl" />
          </button>
        </div>

        {/* Inputs */}
        <form id="modal-add-employee-form" className="mb-6 flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>  {/*some form attr: noValidate*/}

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Full Name
            </label>

            <input {...register('name')}
              type="text"
              placeholder="Enter employee name..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              // required minLength={5}
            /> {/* some attr : autoFocus */}
            {errors.name && <p className="text-xs text-red-500 ml-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input {...register('email')}
              type="email"
              placeholder="example@email.com"
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm transition focus:border-blue-500 focus:outline-2 focus:outline-blue-200"
              // required
            />
            {errors.email && <p className="text-xs text-red-500 ml-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Department
            </label>

            <select {...register('departmentId')}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              // required
            >
              <option value=''>select department</option>
              {department.map(item => {
              return <option key={item.id} value={item.id}>{item.name}</option>
            })}
            </select>
            {errors.departmentId && <p className="text-xs text-red-500 ml-1">{errors.departmentId.message}</p>}
          </div>

        </form>

        {/* Buttons */}
        <div className="flex gap-3">
          <button type="submit" form="modal-add-employee-form" className="grow rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 active:scale-95">  {/*some attr: formNoValidate*/}
            {activeModal.type === 'editE' ? 'Edit Employee' : 'Add Employee'}
          </button>

          <button className="grow rounded-lg border border-gray-300 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-100 active:scale-95" onClick={() => setActiveModal({type : null, selectedId : null})}>
            Cancel
          </button>
        </div>

      </div>
    </section>
  );
};

export default ModalEmployeeAdd;