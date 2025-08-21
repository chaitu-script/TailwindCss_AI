import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [toDoFormData, setToDoFormdata] = useState({
    taskAssignee: "",
    taskName: "",
    taskPriority: "",
    taskStatus: "",
  });

  const [toDoList, setToDoList] = useState([]);
  const [editIndex, setEditInde] = useState(null);
  const[prioriry, setPriority] = useState({
    LOW : 0,
    MEDIUM : 0,
    HIGH : 0
  });

  const[status , setStatus] =useState({

    INPROGRESS :0 ,
    DONE :0,

  });

    useEffect(() => {

      setPriority({
        LOW : toDoList.filter((res) => res.taskPriority ==="LOW").length ,
        MEDIUM : toDoList.filter((res) => res.taskPriority === "MEDIUM" ).length,
        HIGH : toDoList.filter((res) => res.taskPriority=== "HIGH").length ,
      });

      setStatus({
        INPROGRESS : toDoList.filter((res) => res.taskStatus==="INPROGRESS").length,
        DONE :toDoList.filter((res) => res.taskStatus ==="DONE").length
      });


     } , [toDoList]);

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setToDoFormdata((oldData) => ({ ...oldData, [name]: value }));
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (editIndex == null) {
      setToDoList((oldList) => [...oldList, toDoFormData]);
    } else {
      const updated = [...toDoList];
      updated[editIndex] = toDoFormData;
      setToDoList(updated);
      setEditInde(null);
    }
    setToDoFormdata({
      taskAssignee: "",
      taskName: "",
      taskPriority: "",
      taskStatus: "",
    });
  };

  const deleteData = (index) => {
    const updated = toDoList.filter((_, i) => i !== index);
    setToDoList(updated);
  };

  const showData = (index) => {
    setToDoFormdata(toDoList[index]);
    setEditInde(index);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-2xl">
        <h1 className="text-2xl font-bold mb-4 text-gray-700 text-center">
          To-Do Task Manager
          
           <div>
            <h5>
        <div>
          LOW : {prioriry.LOW}
          Medium : {prioriry.MEDIUM} 
          High : {prioriry.HIGH}
        </div>
        <div>
          INPROGRESS :{status.INPROGRESS}
          DONE :{status.DONE}
        </div>
        </h5>
      </div>
    
        </h1>

        <form onSubmit={submitHandler} className="space-y-4">
          {/* Task Assignee */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Task Assignee Name
            </label>
            <input
              type="text"
              name="taskAssignee"
              value={toDoFormData.taskAssignee}
              onChange={inputHandler}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter assignee name"
            />
          </div>

          {/* Task Name */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Task Name
            </label>
            <input
              type="text"
              name="taskName"
              value={toDoFormData.taskName}
              onChange={inputHandler}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter task name"
            />
          </div>

          {/* Task Priority */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Task Priority
            </label>
            <select
              name="taskPriority"
              value={toDoFormData.taskPriority}
              onChange={inputHandler}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Select Priority</option>
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
            </select>
          </div>

          {/* Task Status */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Task Status
            </label>
            <select
              name="taskStatus"
              value={toDoFormData.taskStatus}
              onChange={inputHandler}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Select Status</option>
              <option value="INPROGRESS">INPROGRESS</option>
              <option value="DONE">DONE</option>
            </select>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className={`px-6 py-2 rounded-md font-medium text-white ${
                editIndex == null
                  ? "bg-blue-500 hover:bg-blue-600"
                  : "bg-green-500 hover:bg-green-600"
              }`}
            >
              {editIndex == null ? "Add Task" : "Update Task"}
            </button>
          </div>
        </form>
      </div>

      {/* Table */}
      {toDoList.length > 0 && (
        <div className="mt-8 w-full max-w-4xl">
          <table className="w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-200 text-gray-600 uppercase text-sm">
                <th className="p-3 text-left">#</th>
                <th className="p-3 text-left">Assignee</th>
                <th className="p-3 text-left">Task Name</th>
                <th className="p-3 text-left">Priority</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {toDoList.map((data, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3">{data.taskAssignee}</td>
                  <td className="p-3">{data.taskName}</td>
                  <td className="p-3">{data.taskPriority}</td>
                  <td className="p-3">{data.taskStatus}</td>
                  <td className="p-3 text-center space-x-2">
                    <button
                      type="button"
                      onClick={() => deleteData(index)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => showData(index)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-md text-sm"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
     
    </div>
  );
}

export default App;