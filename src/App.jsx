import './app.css'
import {Routing} from "./Routing.jsx";
import {useEffect, useState} from "react";
import {me} from "./API.js";
import {useNavigate} from "react-router";


function App() {
    const [username, setUsername] = useState("");
    const [isAuth, setIsAuth] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const getMe = async () => {
        try {
            setError(null);
            const res = await me()
            setUsername(res.name);
            setIsAuth(true);
        } catch (error) {
            setError(error.message);
        }
    }

    useEffect(() => {
        getMe()
    },[])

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
            {error && <p className='error-message'>{error}</p>}
            <Routing/>
        </div>
    )
}

export default App
