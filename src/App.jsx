import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserProvider } from 'ethers'
import { Contract } from 'ethers'
import abi from "./contractABI.json"
import { parseEther } from 'ethers'
function App() {
  
  const [deposit,setDeposit]=useState(0)
  const[withdraw,setWithdraw]=useState(0)
  const[balance,setBalance]=useState(0)
  const CONTRACT_ADDRESS="0xDe28517B74820f92e04370f6cF6bFF38ad4A54Ff"


  const depositBank= async ()=>{
    const provider= new BrowserProvider(window.ethereum);
    const signer= await provider.getSigner();
    const contract= new Contract(CONTRACT_ADDRESS,abi,signer);
    const toWei=parseEther(deposit);
    await contract.deposit({value:toWei});
    alert("Deposited")
    
    const bal=await contract.balances("0xd4F7a21cFc11f700Bee0e42dd2931a14125Ca788")
    console.log(bal)
    setBalance(bal)
  }
  
   const withdrawFromBank= async ()=>{
    const provider= new BrowserProvider(window.ethereum);
    const signer= await provider.getSigner();
    const contract= new Contract(CONTRACT_ADDRESS,abi,signer);
    const toWei=parseEther(withdraw);
    await contract.withdraw(toWei);
    alert("Amount Withdran succesfully")
    const bal=await contract.balances("0xd4F7a21cFc11f700Bee0e42dd2931a14125Ca788")
    console.log(bal)
    setBalance(bal)
  }

  return (
    <>
      <h1>Welcome to BANK</h1>
       <input type="text" onChange={(e)=>{setDeposit(e.target.value)}} /> 
      <button onClick={depositBank}>Deposit</button>
      <input type="text" onChange={(e)=>{setWithdraw(e.target.value)}} /> 
      <button onClick={withdrawFromBank}>Withdraw</button>
      <h2>my Balance:{balance}</h2>
    </>
  )
}

export default App


