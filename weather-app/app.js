const request = require('request')

// const url = 'https://api.darksky.net/forecast/628de477a27dfd326205c5891a4990b5/37.8267,-122.4233?units=si'

// request({ url: url , json: true }, (error, response) => {

//     if(error){
//         console.log('Unable to connect to Weather services!')
//     } else if(response.body.error){
//         console.log('Unable to find location.')
//     } else {
//         const tempature = response.body.currently.temperature
//         const rain = response.body.currently.precipProbability
//         const summary = response.body.daily.data[0].summary

//         console.log(summary + ' It is currently ' + tempature + ' degrees out. There is ' + rain + '% chance of rain.')
//     }
// })


const geocodeURL = 'https://api.mapbox.com/geocoding/v5/mapbox.places/la.json?access_token=pk.eyJ1IjoiY2phcml3YWxhIiwiYSI6ImNrMXpic3B4eTB3amszbm10OHA3MHRrNzQifQ.e7Y0y4qMNsADgi4hR_o1Zw&limit=1'

request({ url: geocodeURL , json: true }, (error, response) => {
    if(error){
        console.log('Unable to connect to Weather services!')
    } else if(response.body.features.length === 0) {
        console.log('Unable to find location. Try another search.')
    } else {
        const latitude = response.body.features[0].center[1]
        const longitude = response.body.features[0].center[0]

        console.log(latitude, longitude)
    }
})