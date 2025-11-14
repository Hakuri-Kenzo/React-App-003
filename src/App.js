import Header from './components/header';

function App() {
  const top = "This Data is from Parent Component ";
  const main = "12345";

  return (
    <div className="App">
      <Header 
       top={top}
       main={main}
      />

      
     This is my first react app
      
    </div>
  );
}

export default App;
