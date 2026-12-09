import Departments from './component/organisms/departments'
import Header from './component/molecules/header'
import TabNameProvider from './contexts/tab-name-provider'

function App() {

  return (
    <>
    <TabNameProvider>
      <Header/>
      <Departments/>
    </TabNameProvider>
    </>
  )
}

export default App
