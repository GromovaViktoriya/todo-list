import './app.css'
import {Routing} from "./Routing.jsx";
import {useEffect, useState} from "react";
import {me} from "./API.js";
import {useNavigate} from "react-router";


function App() {
    const [username, setUsername] = useState("");
    const [isAuth, setIsAuth] = useState(false);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const getMe = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            setIsAuth(false);
            setIsCheckingAuth(false);
            return;
        }

        try {
            setError(null);
            const res = await me();
            setUsername(res.name);
            setIsAuth(true);
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                setIsAuth(false);
                setUsername("");
            } else {
                setError(err.message);
            }
        } finally {
            setIsCheckingAuth(false);
        }
    };

    useEffect(() => {
        getMe();
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        setIsAuth(false);
        setUsername("");
        navigate('/login');
    }

    if (isCheckingAuth) {
        return <p className='loading'>Проверка авторизации...</p>;
    }

    return (
        <div className='app'>
            <header className='app-header'>
                {isAuth && <button onClick={handleLogout}>Выйти из аккаунта</button>}
            </header>
            {isAuth && <p>Добро пожаловать, {username}!</p>}
            {error && <p className='error-message'>{error}</p>}
            <Routing isAuth={isAuth} onAuthSuccess={getMe}/>
        </div>
    )
}

export default App
