import "./App.css"
import { useState} from "react"
const App=()=>{
  const[search,setSearch]=useState("");
  const[result,setResult]=useState(null);
  const[error,setError]=useState("");
  const[loading,setLoading]=useState(false);
  async function searchMovie(e){
    e.preventDefault();
    if (!search.trim()) {
      setError("Please enter a movie name");
      return;
    }
    setError("");
    let apikey="1cca0c72"
    let url=`https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`
    try{
      setLoading(true);
          const res=await fetch(url);
          if(!res.ok) throw new Error("Movie not Found");
          const data=await res.json();
          if (data.Response === "False") throw new Error(data.Error || "Movie not found");
          setResult(data);
          console.log(data);
    }
    catch(err){
      setResult(null);
      setError(err.message);
    }
    finally{
      setLoading(false)

    }
  }
  return (<>
  <div className="container">
    <p className="eyebrow">Find your next watch</p>
    <h1>Movie Search</h1>
    <form onSubmit={searchMovie} className="search-form">
<input type="search" placeholder="Search movies..." value={search} onChange={(e)=>setSearch(e.target.value)} />
<button type="submit" disabled={loading}>{loading ? "Searching..." : "Search"}</button>
    </form>
    {loading && <p className="status">Searching movies...</p>}
    {error && <p className="status error">{error}</p>}
    <div className="movie-list">
{result?.Search && result.Search.map((val)=>{
      return(
      <article className="movie" key={val.imdbID}>
        <div className="poster-wrap">
          <img src={val.Poster !== "N/A" ? val.Poster : "https://placehold.co/300x450/1c1c24/f5c518?text=No+Poster"} alt={`${val.Title} poster`} />
        </div>
        <div className="movie-info">
          <h2>{val.Title}</h2>
          <p>{val.Year} <span></span> {val.Type}</p>
        </div>
      </article>
   );
    })}
    </div>
  </div>
  </>)
}
export default App