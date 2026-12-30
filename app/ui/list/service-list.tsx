import React from "react";

const ServiceList: React.FC = () => {
  const items: string[] = [
    "Pruning",
    "Lawn Care",
    "Custom Soil Blends",
    "Organic Pesticides",
    "Green Houses",
    "Vertical Farming",
  ];

  return (
    <div className="w-full">
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li
            key={item}
            className="
              group
              flex min-h-36 flex-col items-center justify-center
              rounded-2xl
              border border-green-100
              bg-tropical-soft
              p-6
              text-center
              shadow-sm
              transition-all duration-300
              hover:-translate-y-1
              hover:border-tropical-forest
              hover:bg-white
              hover:shadow-lg
            "
          >
            {/*  icon */}
            <div
              className="
                mb-4
                flex h-12 w-12 items-center justify-center
                rounded-full
                bg-white
                text-2xl
                shadow-sm
                transition-colors
                group-hover:bg-tropical-forest
              "
              aria-hidden="true"
            >
              🌿
            </div>

            {/* Service name */}
            <h3 className="text-lg font-semibold text-tropical-dark">
              {item}
            </h3>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServiceList;