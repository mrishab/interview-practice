import React from "react";
import Hotel from "./Hotel";

export default class HotelList extends React.Component {
    render() {
        const hotels = [];

        for (const hotelData of this.props.hotelsData) {
            hotels.push(
                <li key={hotelData.hotel_name}>
                    <Hotel
                        name = {hotelData.hotel_name}
                        reviews = {hotelData.num_reviews}
                        stars = {hotelData.num_stars}
                        price = {hotelData.price}
                        amenities = {hotelData.amenities}
                    />
                </li>
            )
        }

        return (
            <div>
                <ul>
                    {hotels}
                </ul>
            </div>
        );
    }
}