import { useState } from "react"
import API from "../api"

export default function SearchPapers(){

const [query,setQuery] = useState("")
const [papers,setPapers] = useState<any[]>([])

const search = async ()=>{

const res = await API.get(`/papers/search?query=${query}`)

setPapers(res.data)

}

return(

<div>

<input onChange={e=>setQuery(e.target.value)}/>

<button onClick={search}>Search</button>

{papers.map(p=>(
<div key={p.title}>
<h3>{p.title}</h3>
<p>{p.abstract}</p>
</div>
))}

</div>

)

}