
import TextField from '@mui/material/TextField';
import "./SearchBox.css";
import { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';

export default function SearchBox({ fetchWeather }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    let handleChange = (evt) => {
        setCity(evt.target.value);
    };

    let handleSubmit = async (evt) => {
        evt.preventDefault();
        console.log("Searching for:", city);
        try {
            await fetchWeather(city);
            setCity("");
            setError(false);
        } catch (error) {
            console.error("Search failed:", error);
            setError(true);
        }
    };

    return (
        <div className="SearchBox">
            <form onSubmit={handleSubmit} className="search-container">
                <input
                    placeholder="Search city..."
                    value={city}
                    onChange={handleChange}
                    className="clean-input"
                />
                <button type="submit" className="clean-btn">
                    <SearchIcon style={{ fontSize: 20 }} />
                </button>
            </form>
            {error && <p className="error-text">City not found!</p>}
        </div>
    );
}