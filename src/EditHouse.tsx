import React from 'react'
import { useParams } from 'react-router';
import { useFetchHouse, useUpdateHouse } from './HouseHooks';
import HouseForm from './houseForm';

const EditHouse = () => {
    const updateHouse = useUpdateHouse();
    const { id } = useParams();
    if (!id) throw new Error("House ID is required");

    // Fetch the house details using the ID
    const { data } = useFetchHouse(Number(id));

  return (
    data ? <HouseForm house={data} submitted={(house) => updateHouse.mutate(house)} /> : null
  )
}

export default EditHouse