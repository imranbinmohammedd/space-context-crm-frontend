import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LayerWorkspace from './pages/LayerWorkspace';
import LeadDetail from './pages/LeadDetail';
import AddContact from './pages/AddContact';
import Layout from './components/Layout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/contact-entry" element={<AddContact />} />
        <Route element={<Layout />}>
          <Route path="/" element={<LayerWorkspace />} />
          <Route path="/layers/:layerNumber" element={<LayerWorkspace />} />
          <Route path="/leads" element={<Navigate to="/layers/1?section=inbox" replace />} />
          <Route path="/leads/:id" element={<LeadDetail />} />
          <Route path="/contacts" element={<Navigate to="/layers/1?section=contacts" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;