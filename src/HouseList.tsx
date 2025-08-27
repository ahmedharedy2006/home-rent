import { useNavigate } from 'react-router-dom';
import useFetchHouses, { useDeleteHouse } from './HouseHooks';
import Can from './Can';

const HouseList = () => {
    const {data} = useFetchHouses();
    const navigate = useNavigate();
    const deleteHouse = useDeleteHouse(); // ✅ initialize hook

    return (
        <>
         <div className="text-center mb-4">
          <h1 className="display-5 fw-bold text-primary">Welcome to Home Rent</h1>
          <p className="lead">Find your perfect home</p>
        </div>
        <div className="container my-4">
            <div className="card shadow-sm">
                <div className="card-header d-flex justify-content-between align-items-center bg-primary text-white">
                    <h2 className="mb-0">Available Houses</h2>
               
                </div>
                <div className="card-body">
                    <table className="table table-bordered table-hover align-middle">
                        <thead className="table-light">
                            <tr>
                                <th>ID</th>
                                <th>Address</th>
                                <th>City</th>
                                <th>State</th>
                                <th>Zipcode</th>
                                <th>Available</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data && data.length ? (
                                data.map(house => (
                                    <tr key={house.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/house/${house.id}`)}>
                                        <td>{house.id}</td>
                                        <td>{house.address}</td>
                                        <td>{house.city}</td>
                                        <td>{house.state}</td>
                                        <td>{house.zipcode}</td>
                                        <td>{house.isAvailable ? <span className="badge bg-success">Yes</span> : <span className="badge bg-danger">No</span>}</td>
                                        <td>
                                            <Can permission='EditHouse'>
                                            <button className="btn btn-sm btn-warning me-2" title="Edit" onClick={e => {
                                                e.stopPropagation();
                                                navigate(`/house/edit/${house.id}`);
                                            }}>
                                                <i className="bi bi-pencil-square"></i> Edit
                                            </button>
                                            </Can>
                                            <Can permission='DeleteHouse'>
                                            <button className="btn btn-sm btn-danger" title="Delete" onClick={e => {
                                                e.stopPropagation();
                                                deleteHouse.mutate(house.id);
                                            }}>
                                               x
                                            </button>
                                            </Can>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="text-center text-muted">No houses available.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        </>
    )
}

export default HouseList