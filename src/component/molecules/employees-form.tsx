import z from "zod";

export default function EmployeesForm () {

     const departments: IDepartment[] = [
    { id: 1, name: "Health & Safety" },
    { id: 2, name: "IT" },
    { id: 3, name: "Finance" },
  ];

  
    return (
        <section className="flex flex-wrap items-center gap-y-3 gap-x-5 mt-8">
          <div className="flex items-center gap-x-2 grow">
            <label htmlFor="search" className="text-sm font-medium text-gray-700">search</label>
            <input type="text" id='search' className="outline-none border border-gray-200 focus:border-black rounded-sm pl-2 py-1 text-sm w-full" placeholder="search name or email..."/>
          </div>

          <div className="flex items-center gap-x-2 grow">
            <label htmlFor="dep" className="text-sm font-medium text-gray-700">department:</label>
          <select name="departments" id="dep" className="text-sm border border-gray-200 pl-2 py-1 rounded-sm w-full focus:border-black">
            <option value='all'>select department</option>
            {departments.map(item => {
              return <option key={item.id} value={item.id}>{item.name}</option>
            })}
          </select>
          </div>
        </section>
    )
}