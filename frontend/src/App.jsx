import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing    from './pages/Landing';
import Dashboard  from './pages/Dashboard';
import Students   from './pages/Students';
import Prediction from './pages/Prediction';
import Analytics  from './pages/Analytics';
import MLModels   from './pages/MLModels';
import About      from './pages/About';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index        element={<Landing />}    />
          <Route path="dashboard"  element={<Dashboard />}  />
          <Route path="students"   element={<Students />}   />
          <Route path="prediction" element={<Prediction />} />
          <Route path="analytics"  element={<Analytics />}  />
          <Route path="models"     element={<MLModels />}   />
          <Route path="about"      element={<About />}      />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
