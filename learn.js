import React from "react";
import ReactDOM from "react-dom/client";

// React.createElement => ReactElement - JS Object => HTML Element (on render)
// This is how we create a ReactElement using core React -
// let parent = React.createElement('div', { id: 'parent' }, React.createElement('div', { id: 'child' }, [React.createElement('h1', {}, "Hello by React!!"), React.createElement('h2', {}, "Hello by React!!")]));

// JSX => Babel transpiles it to React.createElement => ReactElement - JS Object => HTML Element (on render)
// Creating ReactElement using JSX -
// let jsxHeading = (
//   <h1 id="heading" className="head">
//     Namaste React using JSX🚀
//   </h1>
// );

// React Element
// let ele = <span>React Element </span>;

// Element Composition - composing one element into other
// let heading = (
//   <h1 className="head" tabIndex={2}>
//     {ele}
//     Another React Element
//   </h1>
// );

// React Functional Component
// const Title = function () {
//   return (
//     <h1 className="head" tabIndex={2}>
//       Namaste React using JSX🚀
//     </h1>
//   );
// };

// let num = 10;

// Component Composition - composing one component into other
// const HeadingComponent = () => (
//   <div id="container">
//     <Title />
//     {console.log("JS inside JSX !! Wao")}
//     {heading}
//     <h1>{`we can also add variables like this ${num}`}</h1>
//     <h1 className="heading">Namaste React Functional Component</h1>
//   </div>
// );

const Title2 = () => {
  return <h2>Component inside Element</h2>;
};

const heading2 = (
  <div>
    <h1>This is element</h1>
    <Title2 />
    <Title2></Title2>
    {Title2()}
  </div>
);

let root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(parent);
// root.render(jsxHeading);
// root.render(heading);
// root.render(<HeadingComponent />);
root.render(heading2);