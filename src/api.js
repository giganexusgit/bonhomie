// Set VITE_API_URL in a .env file to connect your backend.
export async function send(path,data){
  const base=import.meta.env.VITE_API_URL
  if(!base) throw new Error('No server is connected yet, so nothing was sent.')
  const r=await fetch(base+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
  if(!r.ok) throw new Error('The server rejected the request. Please try again.')
}
