// url="https://open-meteo.com/en/docs?utm_source=chatgpt.com"


let sbmt=document.querySelector(".sbmt")
sbmt.addEventListener("click",function(event){
    event.preventDefault();  // Prevent page refresh
    let city=document.getElementById("city").value;
    console.log(city)
    let url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10&language=en&format=json`;
    console.log(url)
    fetch(url)
        .then(response=>response.json())
        .then(data=>{
            sgst=document.querySelector(".suggestion");
            sgst.innerHTML=""
            let uniqueCities = [...new Set(data.results.map(place => place.name))];
            uniqueCities.forEach(cityName =>{
                
                let div=document.createElement("div");
                div.setAttribute("class","option")
                div.textContent=cityName;
                div.addEventListener("click",function(event){
                    let place = data.results.find(p => p.name === cityName);
                    let cname=place.name;
                    let lat=place.latitude;
                    let lon=place.longitude;
                    document.getElementById("city").value=place.name;
                    console.log("Selected:", place.name);
                    console.log("Latitude:", lat);
                    console.log("Longitude:", lon);
                    // document.getElementById("city_name").textContent=place.name;
                    sgst.innerHTML=""
                    let wurl=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,uv_index,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,weather_code&timezone=auto`;
                    fetch(wurl)
                        .then(response=>response.json())
                        .then(wdata=>{
                            console.log(wdata)
                            document.getElementById("city_name").textContent=cname;
                            document.getElementById("temp").textContent=wdata.current.temperature_2m+ " °C";
                            document.getElementById("feels-like").textContent="Feels-like "+wdata.current.apparent_temperature+" °C";
                            document.getElementById("humidity").textContent=wdata.current.relative_humidity_2m+"%";
                            document.getElementById("himg").src="images/humidity3.png";
                            document.getElementById("himg").hidden=false;
                            document.getElementById("wind").textContent=wdata.current.wind_speed_10m+"km/h";
                            document.getElementById("info-label").hidden=false;
                            document.getElementById("wind-label").hidden=false;
                            document.getElementById("windimg").src="images/windspeed1.png";
                            document.getElementById("windimg").hidden=false;
                            let uv=wdata.current.uv_index;
                            if(uv>=0 && uv<3){
                                document.getElementById("uvi").textContent="Low";
                                document.getElementById("uvi").style.color="rgb(52, 225, 52)";
                            }
                            else if(uv<6){
                                document.getElementById("uvi").textContent="Moderate";
                                document.getElementById("uvi").style.color="yellow";
                            }
                            else if(uv<8){
                                document.getElementById("uvi").textContent="High";
                                document.getElementById("uvi").style.color="orange";
                            }
                            else if(uv<11){
                                document.getElementById("uvi").textContent="Very High";
                                document.getElementById("uvi").style.color="red";
                            }
                            else if(uv>=11){
                                document.getElementById("uvi").textContent="Extreme";
                                document.getElementById("uvi").style.color="purple";
                            }
                            document.getElementById("uvimg").src="images/uvind1.png";
                            document.getElementById("uvimg").hidden=false;
                            document.getElementById("uv-label").hidden=false;
                            if(wdata.current.weather_code===0){
                                document.getElementById("condition").textContent="Sunny";
                                document.getElementById("wimg").src="images/sunny1.jpg";
                                document.getElementById("wimg").hidden=false;
                            }
                            else if(wdata.current.weather_code>=1 && wdata.current.weather_code<=3){
                                document.getElementById("condition").textContent="Cloudy";
                                document.getElementById("wimg").src="images/cloudy1.png";
                                document.getElementById("wimg").hidden=false;
                            }
                            else if(wdata.current.weather_code===45 || wdata.current.weather_code===48){
                                document.getElementById("condition").textContent="Foggy";
                                document.getElementById("wimg").src="images/foggy.jpg";
                                document.getElementById("wimg").hidden=false;
                            }
                            else if(wdata.current.weather_code>=51 && wdata.current.weather_code<=67){
                                document.getElementById("condition").textContent="Rainy";
                                document.getElementById("wimg").src="images/rainy.png";
                                document.getElementById("wimg").hidden=false;
                            }
                            else if(wdata.current.weather_code>=71 && wdata.current.weather_code<=77){
                                document.getElementById("condition").textContent="Snowy";
                                document.getElementById("wimg")="images/snow.jpg";
                                document.getElementById("wimg").hidden=false;
                            }
                            else if(wdata.current.weather_code>=80 && wdata.current.weather_code<=82){
                                document.getElementById("condition").textContent="Rain Showers";
                                document.getElementById("wimg")="images/rainy showers.jpg";
                                document.getElementById("wimg").hidden=false;

                            }
                            else if(wdata.current.weather_code>=95 && wdata.current.weather_code<=99){
                                document.getElementById("condition").textContent="Thunderstorm";
                                document.getElementById("wimg")="images/stormy1.jpg";
                                document.getElementById("wimg").hidden=false;
                            }
                            else{
                                document.getElementById("condition").textContent="Unknown";
                            }
                            console.log("weather data:",wdata);
                            console.log("Current Weather:", wdata.current);
                            console.log("Hourly Weather:", wdata.hourly);
                            console.log("daily Weather:", wdata.daily);
                            console.log("temp:",wdata.daily.temperature_2m_max);
                            let forecast=document.getElementById("forecast");
                            forecast.innerHTML="";
                            for(let i=0;i<7;i++){
                                let div=document.createElement("div");
                                div.setAttribute("class","day")
                                max=wdata.daily.temperature_2m_max[i]+ " °C";
                                min=wdata.daily.temperature_2m_min[i]+ " °C";
                                code=wdata.daily.weather_code[i];
                                let date = new Date(wdata.daily.time[i]);
                                d= date.toLocaleDateString("en-US", {
                                    weekday: "short"
                                });
                                let img=""
                                if(code===0){
                                    img="images/sunny_f.png";
                                
                                }
                                else if(code>=1 && code<=3){
                                    img="images/cloudy_f.png";
                                    
                                }
                                else if(code===45 || code===48){
                                    img="images/foggy_f.png";
                                    
                                }
                                else if(code>=51 && code<=67){
                                    img="images/rainy_f.png";
                                    
                                }
                                else if(code>=71 && code<=77){
                                    img="images/snow_f.png";
                                    
                                }
                                else if(code>=80 && code<=82){
                                    img="images/rainy showers_f.png";
                                    
                                }
                                else if(code>=95 && code<=99){
                                    img="images/stormy_f.png";
                                    
                                }
                                else{
                                    document.getElementById("condition").textContent="Unknown";
                                }
                                // t=wdata.daily.time[i]
                                div.innerHTML=`<p>${d}</p><img src="${img}" width="40" height="40"><p>${max}</p> <p>${min}</p>`
                                
                                forecast.appendChild(div)
                                
                            }

                        })
                        .catch(error=>console.log(error));
                })
                sgst.appendChild(div)
            });
        })
        .catch(error=>console.log(error))
    
})
