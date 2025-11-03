import { useEffect, useRef, useState } from "react"
import "./App.css"
import DisplayResult from "./DisplayResult";

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [trigger, setTrigger] = useState();
  const [score, setScore] = useState({
    scorePoints : 0,
    bestScorePoints : 0
  });

  const array = ["pikachu", "Rayquaza", "Milotic", "Squirtle",
    "Zekrom", "Reshiram", "Blaziken", "Palkia", "Darkrai",
    "Alakazam", "Kyogre", "Zacian"];
  
  const gameChecker = useRef([]);

  const bestScore = useRef(0);

  const randomizer = (arr) => {
    let currentIndex = arr.length - 1;
    let num;
    let arrChecker = [];

    while (!(currentIndex < 0)) {
      num = Math.floor(Math.random() * 12);

      while (arrChecker.includes(num)) {
        num = Math.floor(Math.random() * 12)
      }

      arrChecker.push(num);
      [arr[currentIndex], arr[num]] = [arr[num], arr[currentIndex]];
      currentIndex--;
      
    }
    return arr;
  }

  useEffect(() => {
    if (trigger != undefined) {
      Promise.all(
      trigger.map(async (character) => {
        const responsePokemon = await fetch(`https://pokeapi.co/api/v2/pokemon/${character}`);
        return await responsePokemon.json();

      })
    ).then((result) => setPokemon(result));
    }else{
        Promise.all(
        array.map(async (character) => {
        const responsePokemon = await fetch(`https://pokeapi.co/api/v2/pokemon/${character}`);
        return await responsePokemon.json();
      })
    ).then((result) => setPokemon(result));
    }

  }, [trigger])

  const getElement = (para) => {
    if (gameChecker.current.includes(para.name)) {
      console.log("Already Pressed : " + para.name)
      setScore((prevScore) => {
        return {...prevScore,   scorePoints : 0, bestScorePoints : bestScore.current }
      })
      return randomizer(array);
    }else{
      gameChecker.current.push(para.name)
      setScore((prevScore) => {
        bestScore.current = score.scorePoints + 1;
        return {...prevScore,   scorePoints : score.scorePoints++ }
      })
      setTrigger(randomizer(array));
    }
  }
  // console.log(score.scorePoints)

  return (
    <div id="gameBoard">
      <DisplayResult x={score}/>
      <div id="imageHolder" >
        {pokemon.map((character, index) => {
          return (
            <div id="singleImg" key={index} >
              <img src={character.sprites.other["official-artwork"].front_default} onClick={() => getElement(character)} />
              <p>{character.name}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default App
