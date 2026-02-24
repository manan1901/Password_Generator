import { useCallback, useState, useEffect , useRef } from 'react'



function App() {
  const [length,setLength]= useState(8)
  const [numbers,setNumbers] = useState(false)
  const [char,setChar] = useState(false)
  const [password,setPass] = useState("") 
  
  //use ref hook
  const passwordRef = useRef(null)

  
  
 const passwordGenerator = useCallback(()=>{
   let pass = ""
   let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcderfghijklmnopqrstuvwxyz"
   if (numbers) str+= "1234567890"
   if (char) str+= "!@#$%^&*~`"
   for (let i=1;i<=length;i++){
    let char= Math.floor(Math.random()*str.length+1)
    pass+=str.charAt(char) }
    
     
   
setPass(pass)

 },[length,numbers,char,setPass])

 const copyPasswordToCLip = useCallback(()=>{
  passwordRef.current?.select();
  window.navigator.clipboard.writeText(password)
 },[password])

useEffect(()=>{
  passwordGenerator()
},[length,numbers,char,passwordGenerator])



  return ( 
    <div>
    <div className='flex flex-col justify-start items-center h-20 w-fit mx-10 my-15 rounded-2xl font-bold text-yellow-500 bg-blue-500'><h1 className='hover:underline'>"Password Generator"</h1>
    <div className='  text-violet-500 font-bold bg-white'>
      <input type="text"  
      placeholder='Password'
      className='w-240'
      value={password}
      readOnly  
      ref={passwordRef}
       />
       <button className=' px-8 hover:opacity-87 border-black border-2 bg-green-400'onClick={copyPasswordToCLip}
       >copy</button>
       <div className=' justify-start font-bold text-pink-500 bg-blue-500'>
        <input type="range"
        min={8}
        max={100}
        value={length}
        className='cursor-pointer'
        onChange={(e)=>{setLength(e.target.value)}}
         />
         <label>length:{length}
         </label>
         <input className=' mx-4 mr-1'
         type='checkbox'
         defaultChecked={numbers}
         id="numberInput"
         onChange={()=>{
          setNumbers((prev)=> !prev);
         }}
                  /> 
<label className='ml-0' htmlFor="numberInput">numbers</label>
         <input className='mx-4 mr-1'
         type='checkbox'
         defaultChecked={char}
         id="charInput"
         onChange={()=>{
          setChar((prev)=> !prev);
         }}
                  /> 
<label className='ml-0' htmlFor="charInput">char</label>
         
         
       </div>
    </div>
     
    </div>
    </div>
   )

}
export default App