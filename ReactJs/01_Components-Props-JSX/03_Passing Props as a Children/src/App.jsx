import Card from "./components/Card";
import "./App.css";

function App() {
  return (
    <div>
      {/* 
        First Card component:
        All JSX inside Card becomes `children`
      */}
      <Card name="love babbar">
        <h1>Best Web Dev Course</h1>
        <p>Trying to be consitent in this</p>
        <p>Will complete the course soon</p>
      </Card>

      {/* 
        Second Card component:
        - Component name must start with capital letter
        - JSX inside becomes children automatically
      */}
      <card children="Main ek children hu">
        {/* 
          If this JSX exists(belo line), it will be rendered.
          If you remove this block, then 'Main ek
        children hu' will be printed..
        */}
        Hello Jee, kaise ho sare.
      </card>
    </div>
  );
}

export default App;
