import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CalculadoraRM from './CalculadoraRM';
import LoginPage from './login/page';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <CalculadoraRM />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
