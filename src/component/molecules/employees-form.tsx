import { useForm } from "react-hook-form";
import { searchSchema, type TSearch } from "../../validation/employee-form-search-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useEffect } from "react";
import { FilterContext } from "../../contexts/search-provider";
import { useAppSelector } from "../../redux/hooks";


export default function EmployeesForm () {

  const {register, formState : {errors}, watch} = useForm<TSearch>({resolver : zodResolver(searchSchema), mode : "onChange"}); 
  const {filter, setFilter} = useContext(FilterContext);
  // const {state} = useContext(DataContext);
  const department = useAppSelector(state => state.department)


  const searchValue = watch('search')
  useEffect(() => {
    const trimmedSearch = searchValue?.trim() ?? ''; // we prevent undefined by nullish
    if (errors.search || !trimmedSearch) {
      setFilter(prev => ({...prev, search : ''}))
      return
    }
    const debounceTimer = setTimeout(() => {
      setFilter(prev => ({...prev, search : trimmedSearch}))
      console.log('run ', filter.search,' ',filter.search);
    }, 600);
    return () => clearTimeout(debounceTimer);
  },[searchValue, errors.search, setFilter])


    return (
        <section className="flex flex-wrap items-baseline gap-y-3 gap-x-5 mt-8">
          <div className="flex items-baseline gap-x-2 grow sm:flex-1 min-h-11.5">
            <label htmlFor="search" className="text-sm font-medium text-gray-700">search</label>
            <div className="grow">
              <input type="text" id='search' {...register('search')} className="outline-none border border-gray-200 focus:border-black rounded-sm pl-2 py-1 text-sm w-full" placeholder="search name or email..."/>
            {errors.search && <p className="text-xs text-red-500 ml-1">{errors.search.message}</p>}
            </div>
          </div>

          <div className="flex items-center gap-x-2 grow sm:flex-1">
            <label htmlFor="dep" className="text-sm font-medium text-gray-700">department:</label>
          <select name="department" id="dep" value={filter.department} onChange={event => setFilter(prev => ({...prev, department : Number(event.target.value)}))} className="text-sm border border-gray-200 pl-2 py-1 rounded-sm w-full focus:border-black">
            <option value='0'>all department</option>
            {department.map(item => {
              return <option key={item.id} value={item.id}>{item.name}</option>
            })}
          </select>
          </div>
        </section>
    )
}