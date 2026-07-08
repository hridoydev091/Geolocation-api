const display = document.getElementById("display");

function getlocation(){
    if(navigation.getlocation){
        navigation.getlocation.getCurrentPosition(showPosition,showError);
    } else {
        display.innerHTML("Geolocation is not available in your browser :");
    }
}
function showPosition (){
      display.innerHTML = 
      "Latitude :" +
      showPosition.coords.latitude +
      "<br> Longitude :" +
      showPosition.coords.longitude;
}




    function showError(error) {
  switch(error.code) {
    case error.PERMISSION_DENIED:
      display.innerHTML = "User denied the request for Geolocation."
      break;
    case error.POSITION_UNAVAILABLE:
      display.innerHTML = "Location information is unavailable."
      break;
    case error.TIMEOUT:
      display.innerHTML = "The request to get user location timed out."
      break;
    case error.UNKNOWN_ERROR:
      display.innerHTML = "An unknown error occurred."
      break;
  }
}
    
