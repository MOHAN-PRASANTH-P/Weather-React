const UserData = [
    {
        name: "Albert Roy",
        city: "Melbourne",
        description: "Full-Stack-Developer",
        skills: ["UI / UX" , "Front-End-Developer" , "Back-End-Developer" ,  , "HTML" , "CSS" , "JavaScript" , "React" , "Node"],
        status: false , 
        profile: "image1.jpg",
    },
    {
        name: "Jason McDeal",
        city: "Sydney",
        description: "Front-End-Developer",
        skills: ["UI" , "Front-End-Developer" , "Vlogging"  , "HTML" , "CSS" , "JavaScript"],
        status: true , 
        profile: "image3.jpg.webp",
    },
    {
        name: "Christian Doll",
        city: "Perth",
        description: "Data Scientist",
        skills: ["UI / UX" , "Front-End-Developer" , "Back-End-Developer" ,  , "HTML" , "CSS" , "JavaScript" , "Java" , "Data Structure and Algorithm"],
        status: true , 
        profile: "image2.jpg.avif",
    }
];

function User(props) {
    return <div className="card-container">
        <span className={props.status ? "Pro online" : "Pro offline"}>{props.status ? "ONLINE" : "OFFLINE"}</span>
        <img src={props.profile} className="Img"  alt="User" />
        <h3>{props.name}</h3>
        <h3>{props.city}</h3>
        <p>{props.description}</p>
        <div className="buttons">
            <button className="primary">Message</button>
            <button className="primary outline">Following</button>
        </div>
        <div className="Skills"> 
            <h6>Skills</h6>
            <ul>
                {
                    props.skills.map((skills,index) => (
                        <li key={index}>{skills}</li>
                    ))
                }
            </ul>
        </div>
    </div>
}
export const UserCard = () => {
  return (
    <>
    {
        UserData.map((user, index) => (
            <User key={index} name={user.name} city={user.city} description={user.description} status={user.status}
            profile={user.profile} skills={user.skills} />
        ))
    }
    </>
);
};

// User.propTypes = {
//     name: PropTypes.string.isRequired,
//     city: PropTypes.string.isRequired,
//     description: PropTypes.string.isRequired,
//     skills: PropTypes.arrayOf(PropTypes.string).isRequired,
//     status: PropTypes.bool.isRequired,
//     profile: PropTypes.string.isRequired,
// };