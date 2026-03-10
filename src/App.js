import { useEffect, useState } from "react";

function App() {
  const [character, setCharacter] = useState();

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((response) => response.json())
      .then((data) => setCharacter(data));
  }, []);

  return (
   
    <div className="App" style={{ display: "flex",justifyContent: "space-between", gap: "20px", padding: "20px",
      flexWrap: "wrap", backgroundColor: "#202020", minHeight: "100vh" }}>
    {character?.results.map((item) => (
      <div key={item.id} style={{ display: "flex", width: "550px", margin: "0 auto",
         padding: "17px", border: "3px solid #000000", borderRadius: "10px", backgroundColor: "#4f4e4e",
        cursor: "pointer", }}>
          <img src={item.image} alt={item.name} style={{ width: "200px", height: "200px", borderRadius: "50px",
             border:'1px solid #000000',  }} />
             <ul style={{display: "flex",flexDirection: "column" ,color: "#7c7c7c", }}>
              <li style={{ color: "#000000"}}>{item.name}</li>
               <li>Status:</li>
              <li style={{ color: "#11d90a" }}> {item.status}</li>
              <li>Species: {item.species}</li>
              <li style={{ color: "#000000"}}>location:</li>
              <li style={{ color: "#11d90a"}}> {item.location.name}</li>
            </ul>
        </div>
       )
      )}
      
     
    </div>
  
  );

}

export default App; 
