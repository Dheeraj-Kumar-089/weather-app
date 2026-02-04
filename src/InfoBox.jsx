

import React, { useState } from 'react';
import "./InfoBox.css";
// Icons
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import WbTwilightIcon from '@mui/icons-material/WbTwilight'; // Sunset Icon
import AcUnitIcon from '@mui/icons-material/AcUnit';
import CloudIcon from '@mui/icons-material/Cloud';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import NavigationIcon from '@mui/icons-material/Navigation';
import ThermostatIcon from '@mui/icons-material/Thermostat'; // Feels Like Icon
import CompressIcon from '@mui/icons-material/Compress'; // Pressure Icon
import VisibilityIcon from '@mui/icons-material/Visibility'; // Visibility Icon
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

// Graph Library
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function InfoBox({ info }) {
    const [viewMode, setViewMode] = useState('today'); 
    const [theme, setTheme] = useState('light'); 

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    // --- HELPER COMPONENTS ---

    // 1. Wind Speedometer
    const WindGauge = ({ speedMs, deg }) => {
        const speedKmh = (speedMs * 3.6).toFixed(1);
        const rotation = Math.min((speedKmh / 100) * 180, 180); 
        
        const getDirection = (d) => {
            const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
            return directions[Math.round(d / 45) % 8];
        };

        return (
            <div className="gauge-card">
                <div className="gauge-header">Wind Status</div>
                <div className="gauge-body">
                    <div className="gauge-fill" style={{ transform: `rotate(${rotation}deg)` }}></div>
                    <div className="gauge-cover">
                        <span className="speed-val">{speedKmh}</span>
                        <small>km/h</small>
                    </div>
                </div>
                <div className="wind-direction">
                    <NavigationIcon style={{ transform: `rotate(${deg}deg)`, fontSize: '1rem' }} />
                    <span>{getDirection(deg)}</span>
                </div>
            </div>
        );
    };

    // 2. Humidity Bar
    const HumidityScale = ({ level }) => {
        return (
            <div className="gauge-card">
                <div className="gauge-header">Humidity</div>
                <div className="hum-content">
                    <div className="hum-val">{level}<span>%</span></div>
                    <div className="hum-bar-bg">
                        <div className="hum-fill" style={{ height: `${level}%` }}></div>
                    </div>
                    <div className="hum-label">{level < 30 ? 'Dry' : level > 70 ? 'Humid' : 'Normal'}</div>
                </div>
            </div>
        );
    };

    // 3. Stat Card with Icon
    const StatCard = ({ title, value, unit, icon }) => (
        <div className="stat-card">
            <div className="stat-icon-wrapper">{icon}</div>
            <div className="stat-value">{value} <small>{unit}</small></div>
            <div className="stat-title">{title}</div>
        </div>
    );

    // --- RENDER LOGIC ---

    const getMainIcon = () => {
        if (!info.weatherMain) return <WbSunnyIcon className="main-icon"/>;
        const main = info.weatherMain.toLowerCase();
        if (main.includes("rain") || main.includes("drizzle")) return <ThunderstormIcon className="main-icon rain"/>;
        if (main.includes("cloud")) return <CloudIcon className="main-icon cloud"/>;
        if (main.includes("snow")) return <AcUnitIcon className="main-icon snow"/>;
        return <WbSunnyIcon className="main-icon sun"/>;
    };

    return (
        <div className={`dashboard-wrapper ${theme}`}>
            
            {/* Header */}
            <div className="dash-header">
                <div className="toggle-group">
                    <button 
                        className={`toggle-btn ${viewMode === 'today' ? 'active' : ''}`} 
                        onClick={() => setViewMode('today')}
                    >
                        Today
                    </button>
                    <button 
                        className={`toggle-btn ${viewMode === '5day' ? 'active' : ''}`} 
                        onClick={() => setViewMode('5day')}
                    >
                        Next 5 Days
                    </button>
                </div>
                
                <button className="theme-btn" onClick={toggleTheme}>
                    {theme === 'light' ? <DarkModeIcon/> : <LightModeIcon/>}
                </button>
            </div>

            {/* Content */}
            <div className="dash-content">
                
                {/* --- MODE: TODAY --- */}
                {viewMode === 'today' ? (
                    <>
                        {/* Top Hero Section */}
                        <div className="hero-section">
                            <div className="hero-left">
                                <div className="city-name">{info.city}</div>
                                <div className="big-temp">
                                    {Math.round(info.temp)}&deg;C
                                </div>
                                <div className="weather-desc">
                                    {getMainIcon()}
                                    <span>{info.weather}</span>
                                </div>
                                <div className="hl-temp">
                                    H: {Math.round(info.tempMax)}&deg;C  L: {Math.round(info.tempMin)}&deg;C
                                </div>
                            </div>
                            
                            <div className="hero-right-grid">
                                <WindGauge speedMs={info.windSpeed} deg={info.windDeg} />
                                <HumidityScale level={info.humidity} />
                                
                                {/* Detailed Stats Grid */}
                                <div className="mini-grid">
                                    <StatCard 
                                        title="Feels Like" 
                                        value={Math.round(info.feelsLike)} 
                                        unit="&deg;C" 
                                        icon={<ThermostatIcon fontSize="small"/>}
                                    />
                                    <StatCard 
                                        title="Pressure" 
                                        value={info.pressure} 
                                        unit="hPa" 
                                        icon={<CompressIcon fontSize="small"/>}
                                    />
                                    <StatCard 
                                        title="Visibility" 
                                        value={info.visibility} 
                                        unit="km" 
                                        icon={<VisibilityIcon fontSize="small"/>}
                                    />
                                    <StatCard 
                                        title="Sunrise" 
                                        value={info.sunrise} 
                                        unit="" 
                                        icon={<WbSunnyIcon fontSize="small"/>}
                                    />
                                    <StatCard 
                                        title="Sunset" 
                                        value={info.sunset} 
                                        unit="" 
                                        icon={<WbTwilightIcon fontSize="small"/>}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Graph Section */}
                        <div className="graph-section">
                            <h3>24 Hour Temperature Trend</h3>
                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height={200}>
                                    <AreaChart data={info.hourly}>
                                        <defs>
                                            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                                                <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.3} />
                                        <XAxis dataKey="time" tick={{fill: theme === 'dark' ? '#eee' : '#555', fontSize: 12}} />
                                        <YAxis hide domain={['auto', 'auto']} />
                                        <Tooltip 
                                            contentStyle={{borderRadius: '10px', background: 'rgba(255,255,255,0.9)', border: 'none', color: '#333'}}
                                        />
                                        <Area type="monotone" dataKey="temp" stroke="#8884d8" fillOpacity={1} fill="url(#colorTemp)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </>
                ) : (
                    /* --- MODE: 5 DAYS --- */
                    <>
                         <div className="graph-section large-graph">
                            <h3>5 Day Trend (Min/Max)</h3>
                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height={250}>
                                    <AreaChart data={info.daily} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorMax" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#ff9966" stopOpacity={0.8}/>
                                                <stop offset="95%" stopColor="#ff9966" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="day" tick={{fill: theme === 'dark' ? '#eee' : '#555'}} />
                                        <YAxis tick={{fill: theme === 'dark' ? '#eee' : '#555'}} />
                                        <Tooltip contentStyle={{borderRadius: '10px', color: '#333'}}/>
                                        <Area type="monotone" dataKey="tempMax" stroke="#ff9966" fill="url(#colorMax)" name="Max Temp"/>
                                        <Area type="monotone" dataKey="tempMin" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.3} name="Min Temp"/>
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="daily-list-container">
                            {info.daily && info.daily.map((day, idx) => (
                                <div key={idx} className="daily-row">
                                    <span className="d-day">{day.day}</span>
                                    <div className="d-icon">
                                        <img src={`https://openweathermap.org/img/wn/${day.icon}.png`} alt="weather" />
                                        <span>{day.weather}</span>
                                    </div>
                                    <div className="d-temp">
                                        <span className="high">{day.tempMax}&deg;</span>
                                        <span className="low">{day.tempMin}&deg;</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}