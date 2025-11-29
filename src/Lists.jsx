import "./Card.css";

const List = (props) => {
  return (
    <>
    
      <div className="card" style={{ width: "18rem" }}>
        <img src={props.img} className="card-img-top" alt="..." />
        <div className="card-body">
          <p className="card-text">
            {props.skill}
            <br/>
            {props.level}
          </p>
        </div>
      </div>
    </>
  );
};

export default List;
