import React from 'react'

const Card = (props) => {

    console.log(props);

  return (
      <div className="card">
        <h1>{props.user}, {props.age}</h1>
        <p>React is a JavaScript library for building user interfaces. It allows developers to create reusable UI components and efficiently update the DOM when data changes. React uses a virtual DOM to optimize rendering performance, making it a popular choice for building modern web applications.</p>
        <button>Click Me</button>
      </div>
  )
}

export default Card
