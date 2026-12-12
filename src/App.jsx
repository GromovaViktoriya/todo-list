import './app.css'
import {Routing} from "./Routing.jsx";
import {useEffect, useState} from "react";
import {me} from "./API.js";
import {useNavigate} from "react-router";

const hasToken = () => Boolean(localStorage.getItem('token'));

function App() {
    const [username, setUsername] = useState("");
    const [isAuth, setIsAuth] = useState(false);
    const [isCheckingAuth, setIsCheckingAuth] = useState(hasToken);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const getMe = async () => {
        try {
            const res = await me();
            setError(null);
            setUsername(res.name);
            setIsAuth(true);
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                setIsAuth(false);
                setUsername("");
            } else {
                setError(err.message);
                setIsAuth(true);
            }
        } finally {
            setIsCheckingAuth(false);
        }
    };

    useEffect(() => {
        if (hasToken()) {
            getMe();
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsAuth(false);
        setUsername("");
        setError(null);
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
            {isAuth && username && <p>Добро пожаловать, {username}!</p>}
            {error && <p className='error-message'>{error}</p>}
            <Routing isAuth={isAuth} onAuthSuccess={getMe}/>
        </div>
    )
}

export default App
