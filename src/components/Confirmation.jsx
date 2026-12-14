import "./Confirmation.css";

export default function Confirmation({message, onConfirm, onCancel}) {
    return (
        <div className="overlay">
            <div className="confirmation">
                <h2>Are you sure?</h2>
                <p>{message}</p>

                <button onClick={onCancel}>Cancel</button>
                <button onClick={onConfirm}>Remove</button>
            </div>
        </div>
    )
}