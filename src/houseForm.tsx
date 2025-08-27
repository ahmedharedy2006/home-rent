import { useState, useEffect } from "react";
import type { House } from "./types/house";

type Args = {
  house: House;
  submitted: (house: House) => void;
  errors?: Record<string, string[]>;
  setErrors?: React.Dispatch<React.SetStateAction<Record<string, string[]>>>;
};

const HouseForm = ({ house, submitted, errors = {}, setErrors }: Args) => {
  const [houseState, setHouseState] = useState<House>(house);

  useEffect(() => {
    setHouseState(house);
  }, [house]);

  const handleChange = (field: keyof House, value: string | number | boolean) => {
    setHouseState({ ...houseState, [field]: value });

    // Clear field error on change
    if (setErrors && errors[field as string]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field as string];
        return newErrors;
      });
    }
  };

  return (
    <form
      className="p-4 border rounded bg-light shadow-sm"
      style={{ maxWidth: 500, margin: "2rem auto" }}
      onSubmit={(e) => {
        e.preventDefault();
        submitted(houseState);
      }}
    >
      {/* General Errors */}
      {errors.general && (
        <div className="alert alert-danger mb-3">
          {errors.general.map((msg, i) => <div key={i}>{msg}</div>)}
        </div>
      )}

      {/* Address */}
      <div className="mb-3">
        <input
          type="text"
          className={`form-control ${errors.address ? "is-invalid" : ""}`}
          placeholder="Address"
          value={houseState.address}
          onChange={(e) => handleChange("address", e.target.value)}
        />
        {errors.address && <div className="invalid-feedback">{errors.address[0]}</div>}
      </div>

      {/* City */}
      <div className="mb-3">
        <input
          type="text"
          className={`form-control ${errors.city ? "is-invalid" : ""}`}
          placeholder="City"
          value={houseState.city}
          onChange={(e) => handleChange("city", e.target.value)}
        />
        {errors.city && <div className="invalid-feedback">{errors.city[0]}</div>}
      </div>

      {/* Zip Code */}
      <div className="mb-3">
        <input
          type="text"
          className={`form-control ${errors.zipcode ? "is-invalid" : ""}`}
          placeholder="Zip Code"
          value={houseState.zipcode}
          onChange={(e) => handleChange("zipcode", e.target.value)}
        />
        {errors.zipcode && <div className="invalid-feedback">{errors.zipcode[0]}</div>}
      </div>

      {/* Bedrooms & Bathrooms */}
      <div className="row mb-3">
        <div className="col">
          <input
            type="number"
            className={`form-control ${errors.bedrooms ? "is-invalid" : ""}`}
            placeholder="Bedrooms"
            value={houseState.bedrooms}
            onChange={(e) => handleChange("bedrooms", Number(e.target.value))}
          />
          {errors.bedrooms && <div className="invalid-feedback">{errors.bedrooms[0]}</div>}
        </div>
        <div className="col">
          <input
            type="number"
            className={`form-control ${errors.bathrooms ? "is-invalid" : ""}`}
            placeholder="Bathrooms"
            value={houseState.bathrooms}
            onChange={(e) => handleChange("bathrooms", Number(e.target.value))}
          />
          {errors.bathrooms && <div className="invalid-feedback">{errors.bathrooms[0]}</div>}
        </div>
      </div>

      {/* Submit */}
      <button type="submit" className="btn btn-primary w-100">
        Submit
      </button>
    </form>
  );
};

export default HouseForm;
