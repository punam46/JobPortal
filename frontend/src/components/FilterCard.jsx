import React, { useState } from "react";
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const filterData = [
  {
    filterType: "Location",
    key: "location",
    array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"]
  },
  {
    filterType: "Industry",
     key: "industry",
    array: ["Frontend Developer", "Backend Developer", "Data Analyst", "FullStack Developer", "Tester"]
  },
  {
    filterType: "Salary",
    key: "salary",
    array: ["8-40K", "42-1Lakh", "1Lakh to 5Lakh"]
  },
]

const FilterCard = ({ onFilterChange }) => {
   const [selectedFilter, setSelectedFilter] = useState({
    location: "",
    industry: "",
    salary: ""
  });

  const handleSelection = (key, value) => {
    const updated = { ...selectedFilter, [key]: value };
    setSelectedFilter(updated);
    onFilterChange(updated); // send values to parent
  };
  return (
    <div className="w-full bg-white p-3 rounded-md">
      <h1 className="font-bold text-lg">Filter Jobs</h1>
      <hr className="mt-3" />
     
        {filterData.map((data, index) => (
          <div key={data.filterType} className="font-bold text-lg">
            <h1>{data.filterType}</h1>

             <RadioGroup value={selectedFilter[data.key]}
               onValueChange={(value) => handleSelection(data.key, value)}
             >
            {data.array.map((item) => (
              <div key={item} className="flex items-center space-x-2 my-2 font-normal">
                <RadioGroupItem  value={item} id={`${data.key}-${item}`} />
                <Label htmlFor={`${data.key}-${item}`}>{item}</Label>
              </div>
            ))}
              </RadioGroup>
          </div>
        ))}
    
    </div>
  )
}

export default FilterCard
