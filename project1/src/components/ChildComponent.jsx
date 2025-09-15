
import PropTypes from "prop-types";
import React from 'react'

export const ChildComponent = (props) => {
  return (
    <div>{props.children}</div>
  )
};

ChildComponent.propTypes = {
  children : PropTypes.array,
};
