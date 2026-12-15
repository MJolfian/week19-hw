import Header from './component/molecules/header'
import TabNameProvider from './contexts/tab-name-provider'
import ModalDepartmentProvider from './contexts/modal-department-provider'
import Main from './component/organisms/employees'

function App() {

  return (
    <>
    <TabNameProvider>
        <Header/>
        <ModalDepartmentProvider>
          <Main/>
        </ModalDepartmentProvider>
    </TabNameProvider>
    </>
  )
}

export default App
