import React from 'react'
import { useParams } from 'react-router-dom';
import { useFetchHouse } from './HouseHooks';
import Bids from './Bids';

export const HouseDetail = () => {
    const { id } = useParams();

    if (!id) throw new Error("House ID is required");
    const houseId = parseInt(id);

    const {data} = useFetchHouse(houseId);

    if (!data) return <div>Loading...</div>;

  return (
    <div className="container my-4">
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-info text-white">
          <h2 className="mb-0">{data.address}</h2>
        </div>
        <div className="card-body">
          <div className="row mb-2">
            <div className="col-md-6">
              <h5 className="text-secondary">{data.city}, {data.state} {data.zipcode}</h5>
              <p className="mb-1"><strong>Price:</strong> <span className="text-success">${data.price.toLocaleString()}</span></p>
              <p className="mb-1"><strong>Available:</strong> {data.isAvailable ? <span className="badge bg-success">Yes</span> : <span className="badge bg-danger">No</span>}</p>
            </div>
            <div className="col-md-6">
              <p className="mb-1"><strong>Bathrooms:</strong> {data.bathrooms}</p>
              <p className="mb-1"><strong>Bedrooms:</strong> {data.bedrooms}</p>
            </div>
          </div>
        </div>
      </div>
      <Bids house={data} />
    </div>
  )
}
