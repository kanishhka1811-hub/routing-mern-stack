import { BrowserRouter, Routes, Route } from 'react-router-dom'
import StudentCard from './Components/StudentCard'  
import Navbar from './Components/Navbar'
import Todos from './Components/todos'

import Page1 from './Pages/Page1'
import Page2 from './Pages/Page2'
import Page3 from './Pages/Page3'
import Page4 from './Pages/page4'
import Page5 from './Pages/page5'

import './App.css'
import './index.css'

function App() {

    return (

        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<Page1 />} />

                <Route path="/about" element={<Page2 />} />

                <Route path="/course" element={<Page3 />} />

                <Route path="/details" element={<Page4 />} />

                <Route path="/anything" element={<Page5 />} />

                <Route path="/todos" element={<Todos />} />
                <Route path="/students" element={<StudentCard />} />
            </Routes>

        </BrowserRouter>

    )
}

export default App