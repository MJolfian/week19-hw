import Header from './component/molecules/header'
import TabNameProvider from './contexts/tab-name-provider'
import ModalDepartmentProvider from './contexts/modal-department-provider'
import Main from './component/organisms/main-or-body'

function App() {

//   let value: unknown = "Hello";

// console.log(value.toUpperCase()); // خطا
// if (typeof value === "string") {
//     console.log(value.toUpperCase());
// }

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
