import { Link } from "react-router";
function Nava()
{
    return(
        <nav className="flex items-center justify-between border-b border-slate-200 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-900 text-white">
            <h2 className="m-0 text-lg font-semibold text-white">React Fetching</h2>
            <div className="flex items-center  gap-4 text-sm">
                <Link to="/" className="hover:underline">Home</Link> 
                <Link to="/dragon" className="hover:underline">Dragon Ball</Link>
                <Link to="/rick" className="hover:underline">Rick and Morty</Link>
            </div>
        </nav>
    )
}
export default Nava;