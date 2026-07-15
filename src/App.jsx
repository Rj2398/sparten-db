import './App.css';
import AppRouter from "./routes/AppRouter";
import { useOnlineSync } from './hooks/useOnlineSync';

function App() {
  // Activate automatic online database sync listener
  useOnlineSync();

  return (
    <>
    {/* <div>App</div> */}
    <AppRouter />
    </>
  )
}

export default App
