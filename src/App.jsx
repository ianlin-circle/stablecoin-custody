import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Wallets from './pages/Wallets';
import MintBurn from './pages/MintBurn';
import Payments from './pages/Payments';
import Swap from './pages/Swap';
import Policy from './pages/Policy';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/wallets" replace />} />
            <Route path="wallets" element={<Wallets />} />
            <Route path="mint-burn" element={<MintBurn />} />
            <Route path="payments" element={<Payments />} />
            <Route path="swap" element={<Swap />} />
            <Route path="policy" element={<Policy />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
