import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


function Names()
{
  return(
<>  <App name="Krishna" branch="cse"/>
    <App name="manu" branch="ece"/>
    <App name="keethu" branch="eee"/>
    <App name="prami" branch="cse"/>
    </>
  );
}

createRoot(document.getElementById('root')).render(

    <Names />
)
