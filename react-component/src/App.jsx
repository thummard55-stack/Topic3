
import Lifecycle from "./component/lifecycle";
import Stopwatch from "./component/stopwatch";
import Todo from "./component/to-dolist";
import WindowSize from "./component/windowsize";
import useDebounce from "./component/debounce";
import useLocaclStorage from "./component/localstorage";
import { useState } from "react";
import Maintheme from "./component/maintheme";
import Modal from "./component/model";
import Skeleton from "./component/skeleton";
import { lazy, Suspense } from "react";
 const HeavyComponent = lazy(() =>
  import("./component/heavycomponent")
);

import ScrollToTop from "./component/scrolltop";
import FormFocus from "./component/focusform";
import ErrorBoundary from "./component/errorboundary";
import { WidgetOne,WidgetTwo,WidgetThree } from "./component/widgets";
import EventListener from "./component/eventlistner";

function App(){

  const [name,setName]= useLocaclStorage("username","");

  const [search,setSearch]=useState("");
  const debouncedSearch=useDebounce(search,1000);

  const {width,height}= WindowSize();

  const [isOpen,setIsOpen]=useState(false);

  const [show,setShow]=useState(false);

 

return(
  <div>
    <Lifecycle/>
    <hr/>
    <Stopwatch/>
    <hr/>
    <Todo/>
    <hr/>

    <div style={{textAlign:"center"}}>
  <h1>Custom React Hooks</h1>


      {/* useLocalStorage */}
      <h2>1. useLocalStorage</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h3>Hello, {name || "Guest"}!</h3>

      {/* useDebounce */}
      <h2>2. useDebounce</h2>

      <input
        type="text"
        placeholder="Search something..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Typing: {search}</p>

      <p>Debounced Value: {debouncedSearch}</p>

    
      {/* useWindowSize */}
      <h2>3. useWindowSize</h2>

      <p>Window Width: {width}px</p>
      <p>Window Height: {height}px</p>
  </div>
      <hr/>
      <Maintheme/>

      <hr/>

  <div style={{textAlign:"center"}} >
  <button onClick={() => setIsOpen(true)}>
    Open Modal
  </button>

  <Modal
    isOpen={isOpen}
    onClose={() => setIsOpen(false)}
  >
    <h2>Modal Content</h2>
    <p>This is rendered below Open Modal button.</p>
  </Modal>
</div>
  <hr/>
   <div style={{textAlign:"center"}}>
      <button onClick={() => setShow(true)}>
        Load Heavy Component
      </button>

      {show && (
        <Suspense fallback={ 
        <Skeleton />
        }>
          <HeavyComponent />
        </Suspense>
      )}
    </div>
    <hr/>
    <FormFocus/>
    < ScrollToTop/>

    <hr/>
    <div style={{textAlign:"center"}}>
      <h2>React Error Boundary</h2>
      <hr/>
      <ErrorBoundary>
        <WidgetOne/>
      </ErrorBoundary>
      <hr/>
      <ErrorBoundary>
        <WidgetTwo/>
      </ErrorBoundary>
      <hr/>
      <ErrorBoundary>
        <WidgetThree/>
      </ErrorBoundary>
    </div>
    <hr/>
    <EventListener/>
  </div>

);

}

export default App;