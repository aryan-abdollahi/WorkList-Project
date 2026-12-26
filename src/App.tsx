import Header from "./Components/Header";
import Main from "./Components/Main";

function App() {
  return (
    <div className="flex flex-col  items-center p-4 md:p-14 bg-[#F1F5F1] min-h-svh">
      {/* Component Header*/}
      <Header />
      {/* Component Main  */}
      <Main />

      {/* Component Footer */}
    </div>
  );
}

export default App;
