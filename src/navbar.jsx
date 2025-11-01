import './Navbar.css'
function Navbar(){
    return (
        <div class='nav'>
            <ul class='navul'>
                <li>Home</li>
                <li>About us</li>
                <li>Contact me</li>
                <li>Sources</li>
                <li><select name="" id="dcourse">
                    <option value="" disabled selected>Course</option>
                    <option value="">Javascript</option>
                    <option value="">ReactJS</option>
                    <option value="">NodeJS</option>
                    <option value="">ExpressJS</option>
                    <option value="">MongoDB</option>
                    </select></li>
            </ul>
            <div>
                <input type="text" name="searchTerm" id="searchTerm"  placeholder='Search'/>
                <button>Search</button>
            </div>
        </div>
    )
}
export default Navbar;