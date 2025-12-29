import Nav from "./components/Nav";
import Dashboard from "./pages/Dashboard";
import Menu from "./pages/Menu";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Settings from "./pages/Settings";

export default function Main() {
    return (
        <BrowserRouter>
            <Nav />
            <Routes>
                <Route path="menu" element={<Menu/>} />
                <Route path="dashboard" element={<Dashboard/>} />
                <Route path="settings" element={<Settings/>} />
            </Routes>
        </BrowserRouter>
    );
}
