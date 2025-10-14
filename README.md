# Namaste React course
1) npm - is a package manager which have all the packages hosted in their server
2) package.json - is a configuration for npm
3) package.json - keeps track of what version of packages installed on our system(version maybe updated using '^' or '~')
4) package-lock.json - keeps track of exact version of all dependencies(packages) that is being installed in our system(version is locked, no updation)
5) node_modules - fetches all the code of all the dependencies into our system, it is like a database where all the package exists (it is a collection of dependencies)
6) transitive dependencies - when one dependency needs other dependencies and that other dependencies needs some other dependencies too, then it form a dependency tree (like 'parcel' in package.json is a dependency, but parcel itself needs other packages/dependencies that are being contained in node_modules)
7) npm - to install a package, npx - to execute a package

# Parcel
- Dev build
- Local server
- HMR (Hot Module Replacement {live reloading})
- File Watching Algorithm (written in C++)
- Caching (Faster builds)
- Image Optimization
- Minification
- Bundling (it bundles all the files into a single file)
- Compress
- Consistent Hashing
- Code Splitting (Split files)
- Differential Bundling (Support older browsers)
- Diagnostic
- Error Handling
- Provides HTTPs
- Tree Shaking (Removes unused code)
- Different development and production bundles

# JSX
- Javascript syntax which is easier to create React elements
- Convention where we merge HTML and JS together
- HTML-like or XML-like syntax, but not exactly HTML or XML in JS
- JSX is just a syntax, not a React element (React element is an object)
- JSX is different and React is different (JSX isn't React)
- JSX can't be read by JS-engine/Browsers/React, so it is transpiled (converted into the code which JS-engine/Browsers/React can understand) before it reaches JS-Engine, by parcel (to be exact by babel)
- Babel is a JS-transpiler, that takes JSX and transpiled it into the code that Browsers/Js-engine/React can understand (basically it converts JSX into React code by React.createElement)
- JSX sanitizes every data (whatever is incoming) and prevents cross-site scripting attacks too for us

# React Components
- There are 2 ways of creating React Component that listed below ->
1) Class-based components - OLD
2) Functional components - NEW
=> Every React Component name should start with a capital letter
=> React Functional Component is just a JS function that returns some piece of JSX code or a bunch of ReactElements (bcoz at end of the day, JSX is a React element)
=> React Class-based Component is just a JS class that extends from React.Component class(which comes from React library) and has a render() method that returns some piece of JSX code
- Higher Order Component is a function which takes a component and returns a component
- Higher Order Components basically takes a existing component as an input, enhances(adds extra features to it) and then returns it back (HOC acts as an Enhancer(Modifier) function)

# Props (short-hand for properties)
- Props are just normal arguments to a function
- Passing Props to a Component = Passing arguments to a function
- When we have to dynamically pass some data to a component, it passes as a Prop

# React Hooks
- Normal JS utility functions by React
1) useState() : to create Superpowerful State variables in React (it returns a State variable)
    - We can pass a default value to a State variable by passing it as an argument to useState(default_value)
    - We cann't directly update State variables by '=' like in JS, rather it can be updated using setStateVariable function which is the second parameter of the State Variable definition array
    - State variable : it maintains the State of a component
    - Whenever a State variable changes/updates, React Re-renders the component (i.e. makes that component dynamic {live refresh})
    - To make a component dynamic, we have to use State variables (updating these updates the variable_value and UI both), but it's not possible with normal JS variables (updating these only updates the variable_value but not the UI)
    - Never create State variables inside any conditional statements, loops, functions or outside the component. Always define it at the top level of a functional component to ensure consistency and provide a smoother application experience
2) useEffect() : If we have to do something after rendering the component, write it inside the useEffect(() => {}, [dependency array]) callback function

# There are 2 types of Routing in Web Apps
1) Client-Side Routing : It occurs in the user's browser, allowing for seamless, full-page-reload-free navigation within a Single-Page Application (SPA). It offers faster transitions and enhanced user experience in dynamic apps.
2) Server-Side Routing : While it involves the server sending an entire new HTML page for each navigation request, resulting in a full page load. It prioritizes faster initial load times, better SEO, and accessibility by delivering a full HTML page with each request.

# System Design Notes
- Config_Driven_UI: That UI which is driven by a config (data) which comes from the backend
- Key : Each Element should have unique key, becoz its necessary for React to identify each element uniquely and optimize the performance of our app
- React is fast & efficient in DOM manipulations and this is the problem which is React is solving efficiently (it keeps the UI layer & Data layer sync with each other i.e. when the Data changes, the UI changes)
- React Virtual DOM : It's kind of just a JS object representation, which represents actual DOM but it's not the actual DOM
- Diff Algorithm : It finds out the diff b/w two Virtual DOMs (i.e. updated virtual_DOM & previous virtual_DOM) and then it will calculates the diff and then actually updates the actual DOM
- Whenever there is a change in any State variable, React will find the diff b/w virtual DOMs and it will Re-render our component and updates the Actual DOM
[React Reconciliation Algorithm (React Fiber)](https://namastedev.com/blog/unlocking-reacts-secret-mastering-reconciliation-and-the-diff-algorithm/)
[React Fiber Architecture](https://github.com/acdlite/react-fiber-architecture)
[React Lifecycle Methods Diagram](https://projects.wojtekmaj.pl/react-lifecycle-methods-diagram/)
['Lifting state up' in React](https://react.dev/learn/sharing-state-between-components)
[RTK Query QuickStart](https://redux-toolkit.js.org/tutorials/rtk-query)
- Link : To navigate to a different route, always use 'Link' over anchor tags becoz anchor tag reloads the whole page again(expensive browser operation) while Link doesn't reloads the whole page instead it just replaces/refreshes the current component with the target route component(makes our react application fast), and that's why React Applications are called as SPA (Single Page Applications) - becoz all the routing(new pages) are just components interchanging themselves (via Client-Side Routing) without reloading any pages ("Everything is a 'Component' in React")

# Redux ToolKit
! Redux and React are different libraries
! Redux ToolKit uses Immer library BTS
- Install @reduxjs/toolkit and react-redux
- Build our store
- Connect our store to our app
- Slice (cartSlice)
- dispatch(action) & reducer fn() : for writing/updating the data to a slice of the store
- Selector : for reading the data from the store to a component

# Types of Testing (as a developer)
1) Unit Testing - tesing 1 unit/component in isolation not the whole app
2) Integration Testing - testing multiple components at a time, which all are connected together
3) End to End(E2E) Testing - testing the whole app flow from start to end

# Setting up Testing in our app
- Installed React Testing Library
- Installed Jest
- Installed Babel dependencies
- Configured Babel
- Configured Parcel config file to prevent default babel transpilation, so that we can use our custom babel config file
- Jest configuration
- Installed jsdom library
- Installed '@babel/preset-react' library -> to make JSX work in test cases
- Include '@babel/preset-react' inside my custom babel config
- Installed '@testing-library/jest-dom' library