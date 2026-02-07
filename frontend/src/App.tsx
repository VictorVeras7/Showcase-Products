import { AuthProvider } from './contexts/AuthContext'  
import AppRoutes from './Routes/AppRoutes'  

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
