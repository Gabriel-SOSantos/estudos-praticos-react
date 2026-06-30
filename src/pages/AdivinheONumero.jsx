import { useState } from "react";
import Header from "../components/Header";
import { Forward } from "lucide-react";

function AdivinheONumero() {
  const [result, setResult] = useState("Gere um número");
  const [number, setNumber] = useState("");
  const [correctNumber, setCorrectNumber] = useState("");
  const [tentativa, setTentativas] = useState(0);

  function getRandomNumber() {
    let numero = Math.floor(Math.random() * (100 - 1) + 1);
    setCorrectNumber(numero);
    setTentativas(0);
    setResult("Número Gerado e tentativas zeradas!");
    setNumber("");
    console.log(numero);
  }

  function guessNumber(number) {
    number = parseInt(number);

    setTentativas((tentativa) => tentativa + 1);

    if (number === correctNumber) {
      setTentativas((tentativa) => (tentativa = 0));
      setResult("Número correto! Gere um número aleatório e tente novamente!");
    }

    if (number > correctNumber) {
      setResult("Tente um número menor");
    }

    if (number < correctNumber) {
      setResult("Tente um número maior");
    }
  }

  return (
    <div className="bg-indigo-900 w-screen h-screen justify-center">
      <Header title="Jogo de adivinhação" />
      <div className="mx-auto bg-slate-300 p-2 gap-2 rounded-md w-2xs h-2xs grid grid-cols-1 justify-items-center">
        <h1>{result}</h1>
        <div className="flex gap-2">
          <input
            className="bg-slate-100 outline-slate-400 px-4 py-2 rounded-md"
            type="number"
            placeholder="Digite um número de 1 a 100"
            value={number}
            onChange={(event) => setNumber(event.target.value)}
          />
          <button
            onClick={() => {
              if (!number) {
                return alert("Preencha o campo com um valor válido");
              }
              guessNumber(number);
            }}
            className="bg-indigo-500 p-2 rounded-md text-white font-bold hover:bg-indigo-700"
          >
            <Forward />
          </button>
        </div>
        <h2>Tentativas: {tentativa}</h2>
        <button
          className="bg-indigo-500 p-2 rounded-md text-white font-bold hover:bg-indigo-700"
          onClick={getRandomNumber}
        >
          Gerar número aleatório
        </button>
      </div>
    </div>
  );
}

export default AdivinheONumero;
