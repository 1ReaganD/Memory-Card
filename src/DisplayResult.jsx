import "./DisplayResult.css"

function DisplayResult (props) {
    return (
        <div id="text">
            <h3>Score : {props.x.scorePoints}</h3>
            <h3>Best Score : {props.x.bestScorePoints}</h3>
        </div>
    )
};

export default DisplayResult;