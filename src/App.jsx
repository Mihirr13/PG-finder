import { ToastContainer, Zoom } from "react-toastify";
import AppRouter from "./component/router/AppRouter";
// import './App.css'

function App() {
  return (
    <>
      {" "}
      <AppRouter></AppRouter>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover={false}
        theme="dark"
        transition={Zoom}
      />
    </>
  );
}

export default App;
