import Header from './component/molecules/header'
import TabNameProvider from './contexts/tab-name-provider'
import ModalDepartmentProvider from './contexts/modal-department-provider'
import Main from './component/organisms/main-or-body'

function App() {

  return (
    <>
    <TabNameProvider>
        <Header/>
        <ModalDepartmentProvider>
          {/* <DataProvider> */}
          <Main/>
          {/* </DataProvider> */}
        </ModalDepartmentProvider>
    </TabNameProvider>
    </>
  )
}

export default App
