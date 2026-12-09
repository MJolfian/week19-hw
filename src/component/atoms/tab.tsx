
interface TabProps {
    name : TabName ;
    activeTab : TabName ;
    onSelected : (tab : TabName) => void ;
}
export type TabName = 'departments' | 'employees';

export default function Tab ({name, activeTab, onSelected} : TabProps) {
    const isSelected = activeTab === name;

    return (
        <>
            <button className={`text-sm font-semibold py-1 px-4 cursor-pointer rounded-t-sm border-t border-x border-cyan-800 ${ isSelected ? 'bg-cyan-800 text-white' : 'bg-cyan-50 text-black'}`} onClick={() => onSelected(name)}>{ name === 'departments' ? 'Departments' : 'Employees'}</button>
        </>
    )
}