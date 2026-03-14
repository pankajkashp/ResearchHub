import { useState } from "react"
import API from "../api"

export default function Chatbot(){

const [question,setQuestion] = useState("")
const [answer,setAnswer] = useState("")

const ask = async () => {

  if (!question) {
    setAnswer("Please enter a question")
    return
  }

  try {

    const res = await API.post(
      `/chat/chat?workspace=College&question=${encodeURIComponent(question)}`
    )

    setAnswer(res.data.answer)

  } catch (err: any) {

    console.error(err?.response?.data || err)

    setAnswer("Error contacting AI agent")

  }

}

return(

<div>

<h2>Research Assistant</h2>

<input onChange={e=>setQuestion(e.target.value)}/>

<button onClick={ask}>Ask</button>

<p>{answer}</p>

</div>

)

}