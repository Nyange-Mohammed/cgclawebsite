function initMap() {
    // Get the HTML DOM element that will contain your map
    var mapElement = document.getElementById('map');

    // If map element or google maps script is not loaded, abort safely
    if (!mapElement || typeof google === 'undefined' || !google.maps) {
        return;
    }

    var myLatlng = new google.maps.LatLng(40.69847032728747, -73.9514422416687);
    
    var mapOptions = {
        zoom: 7,
        center: myLatlng,
        scrollwheel: false,
        styles: [
            {
                "featureType": "administrative.country",
                "elementType": "geometry",
                "stylers": [
                    {
                        "visibility": "simplified"
                    },
                    {
                        "hue": "#ff0000"
                    }
                ]
            }
        ]
    };

    // Create the Google Map using element and options defined above
    var map = new google.maps.Map(mapElement, mapOptions);
    
    var addresses = ['New York'];

    if (google.maps.Geocoder) {
        var geocoder = new google.maps.Geocoder();
        for (var x = 0; x < addresses.length; x++) {
            geocoder.geocode({ address: addresses[x] }, function (results, status) {
                if (status === 'OK' && results && results[0]) {
                    new google.maps.Marker({
                        position: results[0].geometry.location,
                        map: map,
                        icon: '/assets/images/loc.png'
                    });
                }
            });
        }
    }
}

// Global callback for Google Maps API loading=async parameter
window.initMap = initMap;

if (document.readyState === 'complete') {
    initMap();
} else {
    window.addEventListener('load', initMap);
}