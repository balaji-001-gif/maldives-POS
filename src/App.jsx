import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { POSPage } from './pages/POSPage';
import { InventoryPage } from './pages/InventoryPage';
import { RecipePage } from './pages/RecipePage';
import { KDSPage } from './pages/KDSPage';
import { FloorPage } from './pages/FloorPage';
import { ReportsPage } from './pages/ReportsPage';
import { CustomersPage } from './pages/CustomersPage';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<POSPage />} />
                <Route path="/inventory" element={<InventoryPage />} />
                <Route path="/recipes" element={<RecipePage />} />
                <Route path="/kds" element={<KDSPage />} />
                <Route path="/floor" element={<FloorPage />} />
                <Route path="/reports" element={<ReportsPage />} />
                <Route path="/customers" element={<CustomersPage />} />
                {/* Add other routes here later */}
            </Routes>
        </BrowserRouter>
    );
}

export default App;
