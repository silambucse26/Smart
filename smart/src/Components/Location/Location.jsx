import React, { useState } from "react";

export default function LocationSelector() {
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const cities = [
    "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli",
    "Vellore", "Erode", "Thoothukudi", "Thanjavur", "Dindigul", "Tiruppur",
    "Nagercoil", "Kanchipuram", "Kumbakonam", "Hosur", "Karur", "Cuddalore",
    "Sivakasi", "Namakkal", "Ooty", "Pollachi", "Rajapalayam", "Pudukkottai",
    "Nagapattinam", "Krishnagiri", "Ambur", "Arakkonam", "Ranipet", "Chidambaram",
    "Perambalur", "Tenkasi", "Villupuram", "Gudiyatham", "Mayiladuthurai",
    "Arani", "Dharmapuri", "Tiruvannamalai", "Vaniyambadi", "Theni", "Ramanathapuram",
    "Coonoor", "Neyveli", "Mannargudi", "Avadi", "Palani", "Kovilpatti",
    "Paramakudi", "Mettupalayam", "Bengaluru", "Mysuru", "Hubballi", "Dharwad",
    "Mangaluru", "Belagavi", "Kalaburagi", "Davangere", "Shivamogga", "Tumakuru",
    "Ballari", "Vijayapura", "Udupi", "Chikkamagaluru", "Bagalkot", "Kolar",
    "Bidar", "Raichur", "Hassan", "Mandya", "Chitradurga", "Ramanagara",
    "Gadag", "Haveri", "Koppal", "Yadgir", "Karwar", "Sirsi", "Sagara",
    "Channapatna", "Gokak", "Ranebennur", "Hospet", "Bhadravathi", "Basavakalyan",
    "Tiptur", "Harihar", "Sira", "Robertsonpet", "Kollegal", "Nanjangud",
    "Sankeshwar", "Mudhol", "Channarayapatna", "Madhugiri", "Sidlaghatta",
    "Mudalgi", "Malavalli", "Yelahanka"
  ];

  const filteredCities = cities.filter((city) =>
    city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Location Image - Opens Modal */}
      <img
        src="location.png"
        alt="Location"
        className="cursor-pointer"
        onClick={() => setIsOpen(true)}
        style={{ width: "50px", height: "50px" }}
      />

      {/* Modal for Location Selection */}
      {isOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Select Your City</h2>
            <input
              type="text"
              placeholder="Search for a city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-box"
            />
            <div className="city-list">
              {filteredCities.map((city, index) => (
                <button
                  key={index}
                  className="city-btn"
                  onClick={() => {
                    setSelectedCity(city);
                    setIsOpen(false);
                  }}
                >
                  {city}
                </button>
              ))}
            </div>
            <button className="close-btn" onClick={() => setIsOpen(false)}>Close</button>
          </div>
        </div>
      )}

      {/* Selected City Display */}
      {selectedCity && <p>Selected City: {selectedCity}</p>}

      {/* Basic CSS for Modal */}
      <style>
  {`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.3); /* Slightly transparent background */
      backdrop-filter: blur(5px); /* Blur effect */
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000; /* Higher z-index to stay in front */
    }
    .modal {
      background: white;
      padding: 20px;
      border-radius: 8px;
      text-align: center;
      width: 300px;
      border: 2px solid green; /* Green outline */
      z-index: 1001; /* Ensure modal is on top */
      position: relative;
    }
    .search-box {
      width: 100%;
      padding: 8px;
      margin-bottom: 10px;
      border: 1px solid #ccc;
      border-radius: 4px;
    }
    .city-list {
      max-height: 150px;
      overflow-y: auto;
      background: white;
      position: relative;
      z-index: 1002; /* Higher z-index to keep cities visible */
    }
    .city-btn {
      display: block;
      width: 100%;
      background: #f0f0f0;
      border: none;
      padding: 8px;
      margin: 5px 0;
      cursor: pointer;
      border-radius: 4px;
    }
    .city-btn:hover {
      background: #d4edda;
    }
    .close-btn {
      background: red;
      color: white;
      border: none;
      padding: 8px 12px;
      cursor: pointer;
      border-radius: 4px;
    }
  `}
</style>

    </div>
  );
}
