import React from "react";

export default class HotelAmenities extends React.Component {
    render() {
        const amenities = [];

        for (const amenityData of this.props.amenitiesData) {
            amenities.push(
                <li key={amenityData}>{amenityData}</li>
            )
        }

        return (
            <div>
                <ul>
                    {amenities}
                </ul>
            </div>
        )
    }
}