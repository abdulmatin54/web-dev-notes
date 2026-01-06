import React from "react";

/*
  Button is a reusable functional component.
  It receives data from the parent component using props.
*/
const Button = (props) => {
  return (
    <div>
      {/* 
        props.children allows us to render any JSX
        passed between <Button>...</Button> tags 
      */}
      {props.children}

      {/* 
        onClick receives a function reference from props.
        We DO NOT call it here (no parentheses),
        React will call it when the button is clicked.
      */}
      <button onClick={props.handleClick}>
        {/* Button label passed as a prop */}
        {props.text}
      </button>
    </div>
  );
};

export default Button;
