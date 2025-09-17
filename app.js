let parent = React.createElement('div', {id: 'parent'}, React.createElement('div', {id: 'child'}, [React.createElement('h1', {}, "Hello by React!!"), React.createElement('h2', {}, "Hello by React!!")]));

let root = ReactDOM.createRoot(document.getElementById('root'));

root.render(parent);
