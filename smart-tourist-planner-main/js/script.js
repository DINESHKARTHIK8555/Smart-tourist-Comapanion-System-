function generatePlan() {
    const city = document.getElementById('city').value;
    const days = document.getElementById('days').value;

    localStorage.setItem('city', city);
    localStorage.setItem('days', days);

    window.location.href = "plan.html";
}



function loadPlan() {
    const city = localStorage.getItem('city');
    const days = localStorage.getItem('days');

    const places = {
        Hyderabad: ["Charminar","Golconda Fort","Hussain Sagar","Ramoji Film City","Qutb Shahi Tombs","Chowmahalla Palace","Falaknuma Palace","Mecca Masjid","Taramati Baradari","KBR National Park","Lumbini Park","Nehru","Zoological Park","Durgam Cheruvu","Hussain Sagar Lake","Botanical Garden","Ramoji Film City","Wonderla Hyderabad","Snow World","Ocean Park","Mount Opera","Laad Bazaar","Shilparamam"],
        Chennai: ["Marina Beach","Elliot’s Beach","Kapaleeshwarar Temple","Ashtalakshmi Temple","Fort St.George","Government Museum Chennai","Birla Planetarium","Valluvar Kottam","Guindy National Park","DakshinaChitra","Santhome Cathedral Basilica","Arignar Anna Zoological Park"],
        Delhi: ["Red Fort","India Gate","Qutub Minar","Lotus Temple","Akshardham Temple","Humayun’s Tomb","Jama Masjid","Rashtrapati Bhavan","Raj Ghat","Jantar Mantar","National Museum","Chandni Chowk"],
        Mumbai: ["Gateway of India","Marine Drive","Juhu Beach","Elephanta Caves","Chhatrapati Shivaji Terminus","Siddhivinayak Temple","Haji Ali Dargah","Colaba Causeway","Sanjay Gandhi National Park","Bandra-Worli Sea Link","Film City Mumbai"],
        Jaipur: ["Hawa Mahal","City Palace","Amber Fort","Nahargarh Fort","Jantar Mantar Jaipur","Jal Mahal","Albert Hall Museum","Birla Mandir Jaipur","Jaigarh Fort","Bapu Bazaar"],
        Ooty: ["Ooty Lake","Botanical Gardens Ooty","Doddabetta Peak","Rose Garden","Nilgiri Mountain Railway","Pykara Lake","Pykara Waterfalls","Tea Museum","Emerald Lake","Avalanche Lake"],
        Munnar: ["Eravikulam National Park","Mattupetty Dam","Tea Gardens Munnar","Top Station","Echo Point","Kundala Lake","Attukal Waterfalls","Tea Museum Munnar","Blossom Park","Anamudi Peak"],
        Kochi: ["Fort Kochi","Chinese Fishing Nets","Mattancherry Palace","Jew Town","Paradesi Synagogue","Marine Drive Kochi","Santa Cruz Basilica","Lulu Mall Kochi","Cherai Beach","Hill Palace Museum"]
    };
if (!places[city]) {
    document.getElementById('output').innerHTML = "Invalid city selected!";
    return;
}
let cityPlaces = [...places[city]]; 

let output = `<h3>${city} - ${days} Days Plan</h3>`;

for (let i = 0; i < days; i++) {

    if (i === 0) {
        cityPlaces.sort(() => Math.random() - 0.5);
    }

    if (cityPlaces.length < 3) {
        cityPlaces = [...places[city]];
        cityPlaces.sort(() => Math.random() - 0.5);
    }

    let morning = cityPlaces.pop();
    let afternoon = cityPlaces.pop();
    let evening = cityPlaces.pop();

    output += `<p><b>Day ${i + 1}</b><br>
    🌅 Morning: ${morning}<br>
    ☀ Afternoon: ${afternoon}<br>
    🌙 Evening: ${evening}</p>`;
}

  
    output += `<h3>🍽️ Must Try Food</h3>
${travelInfo[city].food.join(", ")}`;

output += `<h3>🍴 Famous Restaurants</h3>
${travelInfo[city].restaurants.join(", ")}`;

output += `<h3>🏨 Stay (Hotels)</h3>
${travelInfo[city].hotels.join(", ")}`;
    output += `<h3>Hotels</h3>
    Budget: ₹1000<br>
    Mid: ₹3000<br>
    Luxury: ₹6000`;

    document.getElementById('output').innerHTML = output;
}
const travelInfo = {
Hyderabad: {
    hotels: ["Taj Krishna","ITC Kohenur","Novotel Hyderabad","Trident Hyderabad","Hotel Shadab (budget)"],
    restaurants: ["Paradise Biryani","Bawarchi","Shah Ghouse","Cafe Bahar"],
    food: ["Hyderabadi Biryani","Haleem","Double Ka Meetha","Irani Chai"]
},
Chennai: {
    hotels: ["Taj Coromandel","The Leela Palace","ITC Grand Chola","Radisson Blu","Budget Stay Nearby"],
    restaurants: ["Saravana Bhavan","Murugan Idli Shop","Annalakshmi Restaurant"],
    food: ["Idli & Dosa","Filter Coffee","Sambar Rice","Chettinad Chicken"]
},
Delhi: {
    hotels: ["The Leela Palace","ITC Maurya","Taj Palace","Radisson Blu","Bloomrooms (budget)"],
    restaurants: ["Karim’s","Paranthe Wali Gali","Indian Accent"],
    food: ["Butter Chicken","Chole Bhature","Paratha","Street Chaat"]
},
Mumbai: {
    hotels: ["Taj Mahal Palace","The Oberoi","Trident","JW Marriott","Hotel Suba Palace"],
    restaurants: ["Leopold Cafe","Britannia & Co","Bademiya"],
    food: ["Vada Pav","Pav Bhaji","Bombay Sandwich","Bhel Puri"]
},
Jaipur: {
    hotels: ["Rambagh Palace","Fairmont","ITC Rajputana","Holiday Inn","Zostel"],
    restaurants: ["Chokhi Dhani","LMB"],
    food: ["Dal Baati Churma","Ghewar","Laal Maas","Kachori"]
},
Ooty: {
    hotels: ["Savoy (Taj)","Sterling","Fortune Resort","Zostel"],
    restaurants: ["Earl’s Secret","Nahar Cafe"],
    food: ["Chocolates","Hot Tea","South Indian Meals"]
},
Munnar: {
    hotels: ["Fragrant Nature","Parakkat Resort","Tea County","Zostel"],
    restaurants: ["Rapsy","Saravana Bhavan"],
    food: ["Kerala Sadya","Appam","Parotta","Cardamom Tea"]
},
Kochi: {
    hotels: ["Taj Malabar","Grand Hyatt","Le Meridien","Zostel"],
    restaurants: ["Dhe Puttu","Kashi Art Cafe","Oceanos"],
    food: ["Fish Curry","Puttu","Appam","Seafood"]
}
};

function checkWeather() {
    const weather = Math.random() > 0.5 ? "rain" : "hot";

    let message = "";

    if (weather === "rain") {
        message = "🌧 Rainy Weather! Visiting indoor places like museums & malls.";
    } else {
        message = "☀ Hot Weather! Prefer evening and cool places.";
    }

    document.getElementById('output').innerHTML += `<p><b>${message}</b></p>`;
}
function regenerate() {
    location.reload();
}

if (document.getElementById('output')) {
    loadPlan();
}
