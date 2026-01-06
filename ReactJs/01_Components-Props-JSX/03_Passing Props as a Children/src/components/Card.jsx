import React from "react";

// const Card = (props) => {
//   return (
//     <div>
//         {props.children}
//     </div>
//   )
// }

// We can also write above code by destructuring:
/*
  Card is a reusable component.
  We are using destructuring to directly extract `children`
  from props instead of writing props.children.
*/
const Card = ({ children }) => {
  return (
    <div>
      {/* 
        children represents whatever JSX is placed
        between <Card>...</Card> in the parent component 
      */}
      {children}
    </div>
  );
};

export default Card;
