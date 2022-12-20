import React from "react";

export default class AmenityFilter extends React.Component {
    render() {
        return (
            <div>
                <label>{this.props.name}</label>
                <input type="checkbox" value={this.props.name} checked={this.props.checked ? "checked" : ""} onChange = {this.props.onClick} />
            </div>
        )
    }
}