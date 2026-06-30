import { useState } from "react";
import "./App.css";
import CardHome from "./components/CardHome";
import { useNavigate } from "react-router";

function App() {
  const navigate = useNavigate();

  return (
    <div className="bg-indigo-900 w-screen h-screen flex justify-center">
      <div className="w-[500] space-y-4">
        <h1 className="text-white text-3xl font-bold">
          Sessão de estudos práticos com React
        </h1>
        <div className="grid grid-cols-2 gap-4">
          <div className="">
            <CardHome
              title={"Contador Aprimorado"}
              description={
                "Contador usando o useState que é capaz de aumentar, diminuir e resetar"
              }
              onClick={() => {
                navigate("/contador");
              }}
            />
          </div>

          <div className="">
            <CardHome
              title={"Jogo de adivinhação"}
              description={
                "Compuador escolhe um número aleatório entre 1 e 100"
              }
              onClick={() => {
                navigate("/advinhe-o-numero");
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
