import React, { useContext, useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { AuthContext } from "../../provider/AuthProvider";
import { FaStar } from "react-icons/fa";
import { Helmet } from "react-helmet";

function Alltoys() {
  const alltoys = useLoaderData();
  const { user, loading } = useContext(AuthContext);
  const [searchText, setSearchText] = useState("");
  const [sortType, setSortType] = useState("");
  const [filteredToys, setFilteredToys] = useState(alltoys);

  // Search + Sorting system
  useEffect(() => {
    let data = [...alltoys];

    // Search filter
    if (searchText.trim() !== "") {
      data = data.filter((toy) =>
        toy.toyName.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // Sort filter
    if (sortType === "low") {
      data.sort((a, b) => a.price - b.price);
    } else if (sortType === "high") {
      data.sort((a, b) => b.price - a.price);
    }

    setFilteredToys(data);
  }, [searchText, sortType, alltoys]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner text-primary"></span>
      </div>
    );
  }

  return (
    <div>
      <Helmet>
        <title>All Toys | ToyTopia</title>
      </Helmet>
      <>
        {/* <div className="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 pt-10 ">
          {alltoys.map((alltoy) => (
            <div key={alltoy.toyId} className="card bg-base-100 shadow-xl">
              <figure>
                <img
                  src={alltoy.pictureURL}
                  alt={alltoy.toyName}
                  className="h-52 w-full object-cover"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{alltoy.toyName}</h2>

                <p>
                  Price:{" "}
                  <span className="text-red-500 font-medium">
                    $ {alltoy.price}
                  </span>
                </p>

                <Link to={`/ToyDetails/${alltoy.toyId}`}>
                  <button className="btn w-full btn-primary">View More</button>
                </Link>
              </div>
            </div>
          ))}
        </div> */}
        <div className="w-11/12 mx-auto pt-10">
          {/* Search + Sort UI */}
          <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
            {/* Search Input */}
            <input
              type="text"
              placeholder="Search toy by name..."
              className="input input-bordered w-full md:w-1/3"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            {/* Sort Dropdown */}
            <select
              className="select select-bordered w-full md:w-1/4"
              onChange={(e) => setSortType(e.target.value)}
            >
              <option value="">Sort by Price</option>
              <option value="low">Low to High</option>
              <option value="high">High to Low</option>
            </select>
          </div>

          {/* Toys Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {filteredToys.map((toy) => (
              <div
                key={toy.toyId}
                className="card bg-base-100 shadow-xl hover:-translate-y-2 transition-all duration-200 justify-around hover:shadow-blue-600"
              >
                <figure>
                  <img
                    src={toy.pictureURL}
                    alt={toy.toyName}
                    className="h-52 w-full object-cover"
                  />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{toy.toyName}</h2>

                  <p>
                    Price:{" "}
                    <span className="text-red-500 font-medium">
                      $ {toy.price}
                    </span>
                  </p>

                  <Link to={`/ToyDetails/${toy.toyId}`}>
                    <button className="btn w-full btn-primary">
                      View More
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    </div>
  );
}

export default Alltoys;
