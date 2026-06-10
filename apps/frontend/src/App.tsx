import { Toaster } from 'sonner';
import '../styles/globals.css'
import Form from './components/Form';
import Interview from './components/Interview'
import { Route , Routes , BrowserRouter } from 'react-router-dom'
import Result from './components/Result';

export function App(){
  return (
    <BrowserRouter>
    <Routes>
      < Route path='/signin' element = {<Form/>} />
      < Route path='/interview' element = {<Interview/>} />
      <Route path='/result' element = {<Result/>}/>
    </Routes>

        <Toaster/>
    </BrowserRouter>


  )
}

export default App;
