import React from "react";

const locations = [
  "Dada Dadi Garden, Malad(E), Mumbai-97",
  "Indravan Complex, Datta Mandir Road, Malad(E)",
];

const LocationSearchPanel = (props) => {
  console.log(props);

  return (
    <div>
      {locations.map((elem, index) => {
        return (
          <div
            key={index}
            onClick={() => {
              props.setVehiclePanel(true);
              props.setPanelOpen(false);
            }}
            className="flex gap-4 border-2 p-3 border-gray-100 active:border-black items-center my-4 justify-start"
          >
            <h2 className="h-8 flex items-center justify-center w-4 rounded ml-4">
              <i className="ri-map-pin-line"></i>
            </h2>
            <h4 className="font-medium">{elem}</h4>
          </div>
        );
      })}
    </div>
  );
};

export default LocationSearchPanel;
