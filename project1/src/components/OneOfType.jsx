import PropTypes from "prop-types";
export const OneOfType = (props) => {
  return (
    <div>
        <p>This is the Value of : {props.value}</p>
    </div>
  )
}

OneOfType.propTypes = {
    value : PropTypes.oneOfType([PropTypes.string , PropTypes.number , PropTypes.bool]).isRequired
};