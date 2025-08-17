// src/App.tsx
import AppRoutes from './routes/Routes'
import '../src/styles/App.css'
import 'react-toastify/dist/ReactToastify.css';
function App() {
  return( 
  <div className='page-background'>
     <AppRoutes />
     
  </div>
  );
 
}

export default App