import React from "react";

export default class HotelBookButton extends React.Component {
    render() {
        return (
            <div>
                <button onClick={() => alert("Booking complete")} />
            </div>
        )
    }
}