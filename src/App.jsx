import "./App.css"
import { useState} from "react"
const App=()=>{
  const[search,setSearch]=useState("");
  const[result,setResult]=useState(null);
  const[error,setError]=useState("");
  const[loading,setLoading]=useState(false);
  async function searchMovie(e){
    e.preventDefault();
    let apikey="1cca0c72"
    let url=`https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`
    try{
      setLoading(true);
          const res=await fetch(url);
          if(!res.ok) throw new Error("Movie not Found");
          const data=await res.json();
          setResult(data);
          console.log(data);
    }
    catch(err){
setError(err.message);
    }
    finally{
      setLoading(false)

    }
  }
  return (<>
  <div className="container">
    <h1>Movie Search App</h1>
    <form onSubmit={searchMovie}>
<input type="search" value={search} onChange={(e)=>setSearch(e.target.value)}/>
<button>Search</button>
    </form>
    <div className="movie-List">
{result && (
  <div>

    {result.Search.map((val)=>{
      return(
      <div className="movie">
        <img src={val.Poster} alt=""/>
        <h2>{val.Title}</h2>
        </div>
   );
    })}
  </div>
)}
    </div>
  </div>
  </>)
}
export default App