import { useState } from "react";


const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(title, details);

    const copyTask = [...task];

    copyTask.push({ title: title, details: details });

    setTask(copyTask);
  
    setTitle("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  }

  return (
    <div className="h-screen bg-black lg:flex text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex lg:w-1/2 gap-4 flex-col items-start p-10"
      >
        <h1 className="font-bold text-4xl">Add Notes</h1>

        {/* INPUT FOR HEADING */}
        <input
          type="text"
          className="px-5 py-2 w-full border-2 outline-none rounded font-medium"
          placeholder="Enter Note Heading"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {/* TEXTAREA FOR DESCRIPTION */}
        <textarea
          type="text"
          className="px-5 py-2 w-full h-32 flex items-start flex-row outline-none font-medium border-2 rounded"
          placeholder="Enter Note Description"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
        <button className="bg-white active:bg-gray-200 text-black px-5 py-2 w-full outline-none rounded font-medium">
          Add Note
        </button>
      </form>
      <div className="lg:w-1/2 border-l-2 p-10">
        <h1 className="font-bold text-4xl">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="flex justify-between flex-col items-start relative w-40 h-52 pb-4 py-9 px-4 bg-cover rounded-xl text-black rounded shadow bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]"
              >
                
               <div>
                 <h3 className="font-bold leading-tight text-xl">
                  {elem.title}
                </h3>
                <p className="mt-3 leading-tight text-sm font-medium text-gray-600">
                  {elem.details}
                </p>
                </div>
                <button onClick={() => {deleteNote(idx)}} className="w-full py-1 text-xs rounded font-bold bg-red-500 text-white cursor-pointer active:scale-95">Delete</button>
               
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
