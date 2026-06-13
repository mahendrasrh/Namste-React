const heading= React.createElement('h1', {id: "heading"},"Hello, React!");

const parent=React.createElement('div',{id:"parent"},
 [React.createElement('div',{id:"child1"},"Iam child1"),
    [React.createElement('h1',{id:"heading2"},"h1 tag in child1"),
        React.createElement('h2',{id:"child2"},"Iam child2")],React.createElement('div',{id:"child2"},"Iam child1"),
    [React.createElement('h1',{id:"heading2"},"h1 tag in child1"),
        React.createElement('h2',{id:"child2"},"Iam child2")]]   



         
);




// const root=ReactDom.createRoot(document.getElementById('root'));
const root=ReactDOM.createRoot(document.getElementById('root'));
root.render(parent);