import { useState } from "react"

export default function Batsman() {

    const [runs, setRuns] = useState(0);
    // addSingle Function
    const addSingle = ()=>{
        const updateRuns = runs + 1;
        setRuns(updateRuns);
    }

    // addFour Function
    const addFour = ()=>{
        const updateRuns = runs + 4;
        setRuns(updateRuns);
    }

    // addSix Function
    const addSix = () => {
        const updateRuns = runs + 6;
        setRuns(updateRuns);
    }

    const batsmanStyle = {
        border: '2px solid blue',
        marginBottom: '10px',
        borderRadius: '20px'
    }

    // button style
    const buttonStyle = {
        padding: "10px 15px",
        margin: "5px",
        backgroundColor: "orange",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
    };
    return (
        <div style={batsmanStyle}>
            <h3>Player: Bangla Batsman</h3>
            {
                runs >= 50 && <p>Your Score: 50</p>
            }
            <h2>Score: {runs} </h2>
            <button style={buttonStyle} onClick={addSingle}>Single</button>
            <button style={buttonStyle} onClick={addFour}>Four</button>
            <button style={buttonStyle} onClick={addSix}>Six</button>
        </div >
    )
}