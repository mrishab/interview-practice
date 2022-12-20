# Interview Question for Senior Fullstack Engineering role at Super (aka SnapCommerce)

_Interviewer: Keith Qu_

_Date: December 19th, 2022 T 09:49 AM PST_

Create the necessary React components to display a list of hotels. The hotels should be retrieved from the following API endpoint:

```http
POST https://experimentation-staging.snaptravel.com/interview/hotels
```

Payload structure:

```json
{
  "city": "city_string_input",
  "checkin": "checkin_string_input",
  "checkout": "checkout_string_input",
  "provider": "snaptravel"
}
```

"City" should be search terms (you don't need to create a search input for this exercise, just hard code a city)
Dates can be hard-coded or set to defaults for this step

Include a button next to each hotel that when clicked, will call a function to book the hotel (for the purposes of this exercise, just display an alert saying "You've successfully booked this hotel). For hotels, show their name, number of reviews, stars, city, and price.
Once finished, provide filters for the amenities returned from the API call. To elaborate, you should be displaying filters based on the available amenities from the returned hotels.

You should make each filter clickable, allowing the user to filter the hotels based on the amenity/amenities selected.

For example, all the amenities could be selected by default, but if the user clicks on "wi-fi", it'll remove all the hotels with the "wi-fi" amenity.
rmy-ihxb-mnu