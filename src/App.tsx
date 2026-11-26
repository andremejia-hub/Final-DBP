import { UI } from './api/config';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout, ProtectedRoute } from './components/Common';
import { Login, Register } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { Detail } from './pages/Detail';
import { MyRequests } from './pages/MyRequests';
export default function App() {
  return <BrowserRouter><Routes>
    <Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
    <Route element={<ProtectedRoute/>}><Route element={<Layout/>}>
      <Route path="/dashboard" element={<Dashboard/>}/><Route path={`${UI.detailRoute}/:id`} element={<Detail/>}/><Route path={UI.myRoute} element={<MyRequests/>}/>
    </Route></Route>
    <Route path="*" element={<Navigate to="/dashboard" replace/>}/>
  </Routes></BrowserRouter>;
}
