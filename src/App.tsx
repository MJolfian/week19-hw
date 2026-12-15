import Departments from './component/organisms/main-or-body'
import Header from './component/molecules/header'
import TabNameProvider from './contexts/tab-name-provider'
import ModalDepartmentProvider from './contexts/modal-department-provider'

function App() {

  return (
    <>
    <TabNameProvider>
        <Header/>
        <ModalDepartmentProvider>
          <Departments/>
        </ModalDepartmentProvider>
    </TabNameProvider>
    </>
  )
}

export default App
