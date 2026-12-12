import './app.css'
import {Routing} from "./Routing.jsx";
import {useEffect, useState} from "react";
import {me} from "./API.js";
import {useNavigate} from "react-router";


function App() {
    const [username, setUsername] = useState("");
    const [isAuth, setIsAuth] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        me().then((res) => {
            setUsername(res.name);
            setIsAuth(true);
        })
    }, )

    const handleLogout = () => {
        localStorage.clear();
        setIsAuth(false);
        navigate('/login');
        setUsername("");
    }

    return (
        <div className='app'>
            <header className='app-header'>
                {isAuth && <button onClick={handleLogout}>Выйти из аккаунта</button>}
            </header>
            {isAuth && <p>Добро пожаловать, {username}!</p>}
            <Routing/>
        </div>
    )
}

export default App
