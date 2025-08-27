import React from 'react'
import type { House } from './types/house'
import { useAddBid, useFetchBids } from './BidHooks';

type Args = {
    house: House;
}
const Bids = ({house} : Args) => {
    const {data} = useFetchBids(house.id);
    const addBidMutation = useAddBid();
    const emptyBid = {
        id: 0,
        houseId: house.id,
        bidder: "",
        amount: 0,
    }

    const [bid, setBid] = React.useState(emptyBid);

    const onBidSubmit = () => {
        addBidMutation.mutate(bid);
        setBid(emptyBid);
    }

  return (
    <div className="container my-4">
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Bids for {house.address}</h4>
        </div>
        <div className="card-body">
          <table className="table table-bordered table-striped">
            <thead className="table-light">
              <tr>
                <th>Bidder</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {data?.length ? (
                data.map(bid => (
                  <tr key={bid.id}>
                    <td>{bid.bidder}</td>
                    <td>${bid.amount.toLocaleString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={2} className="text-center text-muted">No bids yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card p-3 shadow-sm">
        <h5 className="mb-3">Place a Bid</h5>
        <form className="row g-2 align-items-end" onSubmit={e => { e.preventDefault(); onBidSubmit(); }}>
          <div className="col-md-5">
            <input
              type="text"
              className="form-control"
              placeholder="Bidder"
              value={bid.bidder}
              onChange={e => setBid({ ...bid, bidder: e.target.value })}
              required
            />
          </div>
          <div className="col-md-5">
            <input
              type="number"
              className="form-control"
              placeholder="Amount"
              value={bid.amount}
              min={1}
              onChange={e => setBid({ ...bid, amount: Number(e.target.value) })}
              required
            />
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-success w-100">Submit Bid</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Bids