import React from "react";
import HotelAmenities from "./HotelAmenities";
import HotelBookButton from "./HotelBookButton"

export default class Hotel extends React.Component {
    render() {
        return (
            <div>
                <p>Name: {this.props.name}</p>
                <p>Reviews: {this.props.reviews}</p>
                <p>Stars: {this.props.stars}</p>
                <p>City: {this.props.city}</p>
                <p>Price: {this.props.price}</p>
                <div>
                    <HotelAmenities amenitiesData = {this.props.amenities}/>
                </div>
                <HotelBookButton/>
            </div>
        )
    }
}