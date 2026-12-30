import './index.css'
import { createRoot } from 'react-dom/client'
import {store} from './store'
import { Provider } from 'react-redux';
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  
  <Provider store={store}>

    <App />
  </Provider>
  
)

console.log(store.getState())