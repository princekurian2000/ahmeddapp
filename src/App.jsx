import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserProvider } from 'ethers'
import { Contract } from 'ethers'
import abi from "./contractABI.json"
function App() {
  const [count, setCount] = useState(0)
  const [value,setValue]=useState(null)
  const CONTRACT_ADDRESS="0xef3619BDB141a66973B234073830378EeC814612"
  const readFromBC= async ()=>{
   
    const provider= new BrowserProvider(window.ethereum);
    const signer= await provider.getSigner();
    const contract= new Contract(CONTRACT_ADDRESS,abi,signer);
    console.log(contract)
    const msg= await contract.mesage();
    setValue(msg.toString())

  }
  return (
    <>
      <h1>Welcome to my First DAPP</h1>
      <button onClick={readFromBC}>Read Value</button>
      <h2>From Blockchain: {value}</h2>
    </>
  )
}

export default App
