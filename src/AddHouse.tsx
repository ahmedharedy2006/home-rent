import React, { useState } from 'react';
import HouseForm from './houseForm';
import type { House } from './types/house';
import { useAddHouse } from './HouseHooks';

const AddHouse = () => {
  const addHouseMutation = useAddHouse();
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  const house: House = {
    id: 0,
    address: "",
    city: "",
    zipcode: "",
    bedrooms: 0,
    bathrooms: 0,
    isAvailable: false,
    price: 0,
    state: ""
  };

  const handleSubmit = (h: House) => {

    addHouseMutation.mutate(h);
  };

  return <HouseForm house={house} submitted={handleSubmit} errors={errors} setErrors={setErrors} />;
};

export default AddHouse;
