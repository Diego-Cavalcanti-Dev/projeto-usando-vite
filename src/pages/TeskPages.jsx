import { useSearchParams } from "react-router-dom";

function TaskPages() {
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");
  return (
    <div className="h-screen w-screen bg-slate-500 p-6 justify-center">
      <div className="w-[500px] space-y-4">
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Detalhes da Tarefa
        </h1>

        <div className="bg-slate-400 p-4 rounded-md shadow">
          <h2 className="text-xl text-white font-bold">{title}</h2>
          <p className="text-white">{description}</p>
        </div>
        <button
          //como centralizar o botão
          onClick={() => window.history.back()}
          className="bg-slate-800 text-white px-4 py-2 rounded-md font-medium"
        >
          Voltar
        </button>
      </div>
    </div>
  );
}

export default TaskPages;
