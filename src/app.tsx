
import {useState} from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {ShortsListPage} from "./pages/ShortsListPage";
import {AddShortPage} from "./pages/AddShortPage";
import {initialShorts} from "./data/shortsData";
import type {ShortItem} from "./types/short";

export const App = () => {
    const [shorts, setShorts] = useState<ShortItem[]>(initialShorts);

    const handleAddShort = (newItem: ShortItem) => {
        setShorts((prev) => [newItem, ...prev]);
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<ShortsListPage shortsData={shorts} /> } />
                <Route path="/add" element={<AddShortPage onAddShort={handleAddShort}/>} />
            </Routes>
        </BrowserRouter>
    );
}