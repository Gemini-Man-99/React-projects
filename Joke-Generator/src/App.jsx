import { useState } from "react";

const App = () => {
    const jokes = [
        {joke: "Did you hear about the circus fire? It was in tents!"},
        {joke: "How do you catch a squirrel? Climb a tree and act like a nut!"},
        {joke: "Did you hear about the guy who invented Lifesavers? They say he made a mint!"},
        {joke: "I told my wife she should embrace her mistakes. She gave me a hug."},
        {joke: "Why don't eggs tell jokes? They might crack up!"},
        {joke: "What did the big flower say to the little flower? 'Hi, bud!' "},
        {joke: "I went to buy some camouflage pants, but I couldn't find any."},
        {joke: "What did the grape say when it got stepped on? Nothing, it just let out a little wine."},
        {joke: "Did you hear about the restaurant on the moon? Great food, no atmosphere!"},
        {joke: "Two sheep walk into a—baaaa."}]
    

      
      const [currentJoke, setCurrentJoke] = useState(jokes[0]);
      
     

      const [visible, setVisible] = useState(true);


      
             
         const generateJoke = () => {

          setVisible(false);

          setTimeout(() => {
                
             const randomIndex = Math.floor(Math.random() * jokes.length);
        setCurrentJoke(jokes[randomIndex]);
        setVisible(true);
             
          }, 400);
      
        };
  
    
    return ( 
      <div className="main">
         <h1>Joke Generator Using React and Joke API</h1>
         <button onClick={generateJoke} >Click to generate a joke</button>
          <p className={`content  ${visible ? 'visible' : 'hidden'} `}>{currentJoke.joke}</p>
      </div>
     );
}
 
export default App;