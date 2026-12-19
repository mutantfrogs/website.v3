import { BrowserRouter as Router, Routes, Route} from "react-router";
import { createContext, useState } from "react";
import Header from "./components/Header"
import AboutPage from "./pages/AboutPage"
import ExplorePage from "./pages/ExplorePage"
import NotesPage from "./pages/NotesPage"
import { SecretContext } from "./context/SecretContext";
import "xp.css/dist/XP.css";
import "./style.css"

function App() {

  const [secrets, setSecrets] = useState(
    {
      artArchive:{seen: false, enabled: false, password: "oldskool",
        description: "enables artwork from 2021 and earlier."},
      hiddenNotes:{seen: false, enabled: false, password: "shadowrealm",
        description: "enables notes that have been hidden from default view."},
    })

  return (
    <div className="flexColumn">
      <Router>
        <SecretContext value={{secrets, setSecrets}}>
          <Header/>
          <Routes>
            <Route path='/' element={<AboutPage/>}></Route>
            <Route path='/explore/:tab?/:post?' element={<ExplorePage/>}></Route>
            <Route path='/notes' element={<NotesPage/>}></Route>
          </Routes>
        </SecretContext>
      </Router>
    </div>
  )
}

export default App
