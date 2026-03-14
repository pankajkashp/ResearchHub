import "./App.css"
import Login from "./pages/Login"
import SearchPapers from "./pages/SearchPapers"
import Chatbot from "./pages/Chatbot"

function App() {

  return (

    <div className="container">

      <h1 className="title">ResearchHub AI</h1>

      <div className="card">
        <Login/>
      </div>

      <div className="card">
        <SearchPapers/>
      </div>

      <div className="card">
        <Chatbot/>
      </div>

    </div>

  )

}

export default App