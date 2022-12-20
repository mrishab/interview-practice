import React from "react";
import AmenityFilter from './AmenityFilter'

export default class AmenitiesFilter extends React.Component {
    render() {
        const amenityViews = Array.from(this.props.amenitiesMap.entries())
                                .map(([amenity, checked]) => <AmenityFilter key={amenity} name={amenity} checked={checked} onClick = {this.props.onClick}/>);
        return (
            <div className="amenitiesFilter">
                {amenityViews}
            </div>
        )
    }
}