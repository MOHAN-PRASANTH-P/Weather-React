import PropTypes from "prop-types";
export const OneOfSample = (props) => {
    const {color}=props;
  return (
    <div style={{backgroundColor : color , padding: "20px" , color: "white"}}>
        <p>This is a Sample Paragraph {color}</p>
    </div>
  )
}

OneOfSample.propTypes = {
    color:PropTypes.oneOf(["red" , "green" , "blue"]).isRequired
};
