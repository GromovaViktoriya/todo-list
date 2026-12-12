import {Route, Routes} from "react-router";
import {TodolistPage} from "./TodolistPage.jsx";
import {LoginPage} from "./LoginPage.jsx";
import {AuthPage} from "./AuthPage.jsx";

export const Routing = () => {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />}/>
            <Route path="/" element={<AuthPage/>}/>
            <Route path="/todolist" element={<TodolistPage/>}/>
        </Routes>
    )
}
