
import "./Title.css";

//קומפוננטה שאחראית על החלק העליון- הכותרת 
function Title() {
  return (
    <div className="title-container">
      <h1 className="title">
        Get <span className="highlight">S*</span>IT DONE
      </h1>
    </div>
  );
}

export default Title;

