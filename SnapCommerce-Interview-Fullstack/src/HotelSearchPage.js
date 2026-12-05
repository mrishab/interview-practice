import React from "react";
import AmenitiesFilter from "./AmenitiesFilter";
import HotelList from "./HotelList";

export default class HotelSearchPage extends React.Component {
    constructor(props) {
        super(props);

        this.state ={
            hotelsData: [],
            amenitiesMap: new Map(),
            filteredHotels: []
        };
    }

    componentDidMount() {
        const requestOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                city: 'Seattle',
                checkin: '2022-01-01T12:00:00',
                checkout: '2022-02-02T10:00:00',
                provider: 'snaptravel'
            })
        };

        fetch("https://experimentation-staging.snaptravel.com/interview/hotels", requestOptions)
            .then(response => response.json())
            .then(data => {
                const amenitiesMap = data.hotels
                                            .flatMap(hotel => hotel.amenities)
                                            .reduce(
                                                (amenityMap, amenity) => amenityMap.set(amenity, false),
                                                new Map()
                                            );
                this.setState({
                    hotelsData: data.hotels,
                    filteredHotels: data.hotels,
                    amenitiesMap
                });
            });
    }

    handleFilterOnClick(event) {
        const state = Object.assign({}, this.state);

        const clickedAmenity = event.target.value;
        const checkValue = state.amenitiesMap.get(clickedAmenity);
        const toggledValue = !checkValue;
        state.amenitiesMap.set(clickedAmenity, toggledValue);

        state.filteredHotels = state.hotelsData.filter(hotel => this.hotelHasAllAmenities(state.amenitiesMap, hotel));

        this.setState(state);
    }

    hotelHasAllAmenities(amenitiesMap, hotel) {
        return Array.from(amenitiesMap)
            .filter(([_, checked]) => checked)
            .reduce((isMatching, [amenity, _]) => isMatching && hotel.amenities.includes(amenity), true)
    }

    hotelHasOnlyCheckedAmenities(amenitiesMap, hotel) {
        return hotel.amenities.reduce((hasMatch, amenity) => hasMatch && amenitiesMap.get(amenity), true);
    }

    render() {
        return (
            <div>

                <div>
                    <AmenitiesFilter
                        amenitiesMap = {this.state.amenitiesMap}
                        onClick={e => this.handleFilterOnClick(e)}
                    />
                </div>
                <div>
                    <HotelList
                        hotelsData = {this.state.filteredHotels}
                    />
                </div>
            </div>
        );
    }
}