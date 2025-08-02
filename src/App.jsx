import "./App.css";
import { Provider } from "react-redux";
import { store } from "./redux";
import Approutes from "./Approutes";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <Provider store={store}>
    <Approutes/>
      </Provider>
      <ToastContainer/>
    </>
  );
}

export default App;
