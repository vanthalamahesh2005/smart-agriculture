import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Weather from './pages/Weather';
import Crops from './pages/Crops';
import Soil from './pages/Soil';
import Irrigation from './pages/Irrigation';
import Assistant from './pages/Assistant';
import Disease from './pages/Disease';
import Market from './pages/Market';
import Schemes from './pages/Schemes';
import Satellite from './pages/Satellite';
import Recommendations from './pages/Recommendations';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Fleet from './pages/Fleet';

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          {/* Auth Route */}
          <Route path="/login" element={<Auth />} />

          {/* Main App Layout */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="weather" element={<Weather />} />
            <Route path="crops" element={<Crops />} />
            <Route path="soil" element={<Soil />} />
            <Route path="irrigation" element={<Irrigation />} />
            <Route path="fleet" element={<Fleet />} />
            <Route path="assistant" element={<Assistant />} />
            <Route path="disease" element={<Disease />} />
            <Route path="market" element={<Market />} />
            <Route path="schemes" element={<Schemes />} />
            <Route path="satellite" element={<Satellite />} />
            <Route path="recommendations" element={<Recommendations />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}
