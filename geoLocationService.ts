function getLocation(): void{
    const divGeo = document.getElementById('geolocation') as HTMLDivElement;

    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition((position) => {
            const latitude = position.coords.latitude.toFixed(2);
            const longitude = position.coords.longitude.toFixed(2);
            divGeo.innerHTML = `Latitude: ${latitude}, Longitude: ${longitude}`;
        });
    } else{
        divGeo.innerHTML = "Geolocalização não suportada pelo navegador.";
    }    
}

export { getLocation };