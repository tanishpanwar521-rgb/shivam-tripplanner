/*=========================================================
    UJJAIN TRIP PLANNER
    maps.js

    PART 1A
    GOOGLE MAPS FOUNDATION
=========================================================*/

"use strict";

/*=========================================================
    MAP SYSTEM
=========================================================*/

const UjjainMap = {

    /*=====================================================
        CONFIGURATION
    =====================================================*/

    config: {

        defaultCenter: {

            lat: 23.1765,

            lng: 75.7885

        },

        defaultZoom: 13,

        mapType: "roadmap"

    },

    /*=====================================================
        MAP OBJECTS
    =====================================================*/

    map: null,

    directionsService: null,

    directionsRenderer: null,

    distanceService: null,

    pickupMarker: null,

    destinationMarker: null,

    /*=====================================================
        DOM ELEMENTS
    =====================================================*/

    elements: {

        mapContainer: null,

        pickupInput: null,

        destinationInput: null,

        distanceText: null,

        durationText: null

    },

    /*=====================================================
        INITIALIZATION
    =====================================================*/

    init() {

        this.cacheDOM();

        if (!this.elements.mapContainer) return;

        this.createMap();

        this.bindEvents();

        console.log("Google Maps Initialized");

    },

    /*=====================================================
        CACHE DOM
    =====================================================*/

    cacheDOM() {

        this.elements.mapContainer =

            document.querySelector("#map");

        this.elements.pickupInput =

            document.querySelector("#pickup");

        this.elements.destinationInput =

            document.querySelector("#destination");

        this.elements.distanceText =

            document.querySelector("#distanceValue");

        this.elements.durationText =

            document.querySelector("#durationValue");

    },

    /*=====================================================
        CREATE MAP
    =====================================================*/

    createMap() {

        this.map = new google.maps.Map(

            this.elements.mapContainer,

            {

                center: this.config.defaultCenter,

                zoom: this.config.defaultZoom,

                mapTypeId: this.config.mapType,

                streetViewControl: false,

                fullscreenControl: true,

                mapTypeControl: false,

                zoomControl: true

            }

        );

        this.directionsService =

            new google.maps.DirectionsService();

        this.directionsRenderer =

            new google.maps.DirectionsRenderer({

                suppressMarkers: false,

                preserveViewport: false

            });

        this.directionsRenderer.setMap(this.map);

    },

    /*=====================================================
        EVENTS
    =====================================================*/

    bindEvents() {

        if (this.elements.pickupInput) {

            this.elements.pickupInput.addEventListener(

                "change",

                () => this.updateRoute()

            );

        }

        if (this.elements.destinationInput) {

            this.elements.destinationInput.addEventListener(

                "change",

                () => this.updateRoute()

            );

        }

    }

};

/*=========================================================
    GOOGLE MAP CALLBACK
=========================================================*/

window.initMap = function () {

    UjjainMap.init();

};

/*=========================================================
    END OF PART 1A
=========================================================*/

/*=========================================================
    PART 1B
    AUTOCOMPLETE • ROUTE • DISTANCE MATRIX
=========================================================*/

Object.assign(UjjainMap, {

    /*=====================================================
        INITIALIZE AUTOCOMPLETE
    =====================================================*/

    initAutocomplete() {

        if (!this.elements.pickupInput ||
            !this.elements.destinationInput) {

            return;
        }

        this.pickupAutocomplete = new google.maps.places.Autocomplete(

            this.elements.pickupInput,

            {
                componentRestrictions: {
                    country: "in"
                },
                fields: [
                    "geometry",
                    "formatted_address",
                    "name"
                ]
            }

        );

        this.destinationAutocomplete =

            new google.maps.places.Autocomplete(

                this.elements.destinationInput,

                {
                    componentRestrictions: {
                        country: "in"
                    },
                    fields: [
                        "geometry",
                        "formatted_address",
                        "name"
                    ]
                }

            );

        this.pickupAutocomplete.addListener(

            "place_changed",

            () => this.updateRoute()

        );

        this.destinationAutocomplete.addListener(

            "place_changed",

            () => this.updateRoute()

        );

    },

    /*=====================================================
        UPDATE ROUTE
    =====================================================*/

    updateRoute() {

        const origin =
            this.elements.pickupInput.value.trim();

        const destination =
            this.elements.destinationInput.value.trim();

        if (!origin || !destination) {

            return;

        }

        this.calculateRoute(origin, destination);

    },

    /*=====================================================
        CALCULATE ROUTE
    =====================================================*/

    calculateRoute(origin, destination) {

        this.directionsService.route(

            {

                origin,

                destination,

                travelMode:

                    google.maps.TravelMode.DRIVING

            },

            (result, status) => {

                if (

                    status !==

                    google.maps.DirectionsStatus.OK

                ) {

                    console.error(status);

                    return;

                }

                this.directionsRenderer.setDirections(

                    result

                );

                this.updateTripInfo(result);

            }

        );

    },

    /*=====================================================
        UPDATE DISTANCE & TIME
    =====================================================*/

    updateTripInfo(result) {

        const leg =

            result.routes[0].legs[0];

        if (!leg) return;

        if (this.elements.distanceText) {

            this.elements.distanceText.textContent =

                leg.distance.text;

        }

        if (this.elements.durationText) {

            this.elements.durationText.textContent =

                leg.duration.text;

        }

        /*---------------------------------------------
            UPDATE TAXI MODULE
        ---------------------------------------------*/

        if (

            typeof TaxiBooking !== "undefined"

        ) {

            TaxiBooking.data.distance =

                leg.distance.value / 1000;

            TaxiBooking.calculateFare();

        }

    }

});

/*=========================================================
    UPDATE MAP INITIALIZATION
=========================================================*/

const previousMapInit = UjjainMap.init.bind(UjjainMap);

UjjainMap.init = function () {

    previousMapInit();

    this.initAutocomplete();

};

/*=========================================================
    END OF PART 1B
=========================================================*/

/*=========================================================
    PART 1C
    CUSTOM MARKERS & INFO WINDOWS
=========================================================*/

Object.assign(UjjainMap, {

    /*=====================================================
        MARKERS
    =====================================================*/

    markers: [],

    infoWindow: null,

    /*=====================================================
        INITIALIZE INFO WINDOW
    =====================================================*/

    initInfoWindow() {

        this.infoWindow = new google.maps.InfoWindow();

    },

    /*=====================================================
        CLEAR ALL MARKERS
    =====================================================*/

    clearMarkers() {

        this.markers.forEach(marker => {

            marker.setMap(null);

        });

        this.markers = [];

    },

    /*=====================================================
        ADD MARKER
    =====================================================*/

    addMarker(data) {

        const marker = new google.maps.Marker({

            position: data.position,

            map: this.map,

            title: data.title,

            animation: google.maps.Animation.DROP,

            icon: data.icon || null

        });

        marker.addListener("click", () => {

            this.infoWindow.setContent(`

                <div class="map-info-window">

                    <h3>${data.title}</h3>

                    <p>${data.description}</p>

                </div>

            `);

            this.infoWindow.open({

                anchor: marker,

                map: this.map

            });

        });

        this.markers.push(marker);

    },

    /*=====================================================
        LOAD DEFAULT PLACES
    =====================================================*/

    loadDefaultMarkers() {

        this.clearMarkers();

        const places = [

            {
                title: "Mahakaleshwar Temple",
                description: "Famous Jyotirlinga Temple",
                position: {
                    lat: 23.1828,
                    lng: 75.7682
                }
            },

            {
                title: "Ram Ghat",
                description: "Holy Shipra River Ghat",
                position: {
                    lat: 23.1793,
                    lng: 75.7848
                }
            },

            {
                title: "Harsiddhi Temple",
                description: "Shakti Peeth Temple",
                position: {
                    lat: 23.1810,
                    lng: 75.7704
                }
            },

            {
                title: "Kal Bhairav Temple",
                description: "Ancient Temple",
                position: {
                    lat: 23.2050,
                    lng: 75.7638
                }
            },

            {
                title: "Hotel Abika Elite",
                description: "Luxury Hotel",
                position: {
                    lat: 23.1704,
                    lng: 75.8014
                }
            },

            {
                title: "Anjushree Hotel",
                description: "5 Star Hotel",
                position: {
                    lat: 23.1615,
                    lng: 75.8089
                }
            },

            {
                title: "Taxi Stand",
                description: "24×7 Taxi Service",
                position: {
                    lat: 23.1768,
                    lng: 75.7872
                }
            }

        ];

        places.forEach(place => {

            this.addMarker(place);

        });

    },

    /*=====================================================
        FIT ALL MARKERS
    =====================================================*/

    fitMarkers() {

        if (!this.markers.length) return;

        const bounds = new google.maps.LatLngBounds();

        this.markers.forEach(marker => {

            bounds.extend(marker.getPosition());

        });

        this.map.fitBounds(bounds);

    }

});

/*=========================================================
    UPDATE INITIALIZATION
=========================================================*/

const previousInitPart1C = UjjainMap.init.bind(UjjainMap);

UjjainMap.init = function () {

    previousInitPart1C();

    this.initInfoWindow();

    this.loadDefaultMarkers();

    this.fitMarkers();

};

/*=========================================================
    END OF PART 1C
=========================================================*/

/*=========================================================
    PART 1D
    LIVE LOCATION • NAVIGATION • MAP THEMES
=========================================================*/

Object.assign(UjjainMap, {

    /*=====================================================
        USER LOCATION
    =====================================================*/

    locateUser() {

        if (!navigator.geolocation) {

            alert("Geolocation is not supported.");

            return;

        }

        navigator.geolocation.getCurrentPosition(

            (position) => {

                const userLocation = {

                    lat: position.coords.latitude,

                    lng: position.coords.longitude

                };

                if (this.userMarker) {

                    this.userMarker.setMap(null);

                }

                this.userMarker = new google.maps.Marker({

                    position: userLocation,

                    map: this.map,

                    title: "Your Location",

                    animation: google.maps.Animation.BOUNCE,

                    icon: {
                        url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png"
                    }

                });

                this.map.setCenter(userLocation);

                this.map.setZoom(15);

            },

            () => {

                alert("Unable to get your location.");

            }

        );

    },

    /*=====================================================
        GOOGLE MAP NAVIGATION
    =====================================================*/

    openNavigation() {

        const pickup =
            this.elements.pickupInput.value.trim();

        const destination =
            this.elements.destinationInput.value.trim();

        if (!pickup || !destination) {

            alert("Enter pickup and destination first.");

            return;

        }

        const url =

            `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(pickup)}&destination=${encodeURIComponent(destination)}&travelmode=driving`;

        window.open(url, "_blank");

    },

    /*=====================================================
        CHANGE TRAVEL MODE
    =====================================================*/

    changeTravelMode(mode) {

        const pickup =
            this.elements.pickupInput.value.trim();

        const destination =
            this.elements.destinationInput.value.trim();

        if (!pickup || !destination) return;

        this.directionsService.route({

            origin: pickup,

            destination: destination,

            travelMode: google.maps.TravelMode[mode]

        }, (result, status) => {

            if (status === "OK") {

                this.directionsRenderer.setDirections(result);

                this.updateTripInfo(result);

            }

        });

    },

    /*=====================================================
        DARK MODE
    =====================================================*/

    enableDarkMode() {

        this.map.setOptions({

            styles: [

                {

                    elementType: "geometry",

                    stylers: [

                        { color: "#1d2c4d" }

                    ]

                },

                {

                    elementType: "labels.text.fill",

                    stylers: [

                        { color: "#8ec3b9" }

                    ]

                },

                {

                    elementType: "labels.text.stroke",

                    stylers: [

                        { color: "#1a3646" }

                    ]

                }

            ]

        });

    },

    /*=====================================================
        LIGHT MODE
    =====================================================*/

    enableLightMode() {

        this.map.setOptions({

            styles: []

        });

    },

    /*=====================================================
        LOAD HOTEL MARKERS
    =====================================================*/

    loadHotelMarkers() {

        if (

            typeof HotelBooking === "undefined"

        ) return;

        HotelBooking.data.hotels.forEach(hotel => {

            if (

                !hotel.latitude ||

                !hotel.longitude

            ) return;

            this.addMarker({

                title: hotel.name,

                description:

                    hotel.location,

                position: {

                    lat: hotel.latitude,

                    lng: hotel.longitude

                }

            });

        });

    }

});

/*=========================================================
    MAP CONTROLS
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        const locateBtn =

            document.querySelector("#locateUser");

        const navigateBtn =

            document.querySelector("#navigateRoute");

        const darkBtn =

            document.querySelector("#darkMap");

        const lightBtn =

            document.querySelector("#lightMap");

        const travelMode =

            document.querySelector("#travelMode");

        if (locateBtn) {

            locateBtn.addEventListener(

                "click",

                () =>

                    UjjainMap.locateUser()

            );

        }

        if (navigateBtn) {

            navigateBtn.addEventListener(

                "click",

                () =>

                    UjjainMap.openNavigation()

            );

        }

        if (darkBtn) {

            darkBtn.addEventListener(

                "click",

                () =>

                    UjjainMap.enableDarkMode()

            );

        }

        if (lightBtn) {

            lightBtn.addEventListener(

                "click",

                () =>

                    UjjainMap.enableLightMode()

            );

        }

        if (travelMode) {

            travelMode.addEventListener(

                "change",

                (event) =>

                    UjjainMap.changeTravelMode(

                        event.target.value

                    )

            );

        }

    }

);

/*=========================================================
    END OF MAPS.JS
=========================================================*/

console.log(
`
=====================================
 GOOGLE MAP MODULE
 Production Ready
=====================================
`
);