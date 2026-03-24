
import {useState} from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {ShortsListPage} from "./pages/ShortsListPage";
import {initialShorts} from "./data/shortsData";
import type {ShortItem} from "./types/short";

export const App = () => {
    const [shorts, setShorts] = useState<ShortItem[]>(initialShorts);
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<ShortsListPage shortsData={shorts} /> } />
            </Routes>
        </BrowserRouter>
    );
}