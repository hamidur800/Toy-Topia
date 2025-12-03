import React, { useContext, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../../provider/AuthProvider";
import { FaStar } from "react-icons/fa";
import { Helmet } from "react-helmet";
import { GoCheck } from "react-icons/go";

const ToyDetails = () => {
  const { user } = useContext(AuthContext);
  const toys = useLoaderData();
  const { id } = useParams();
  const toy = toys.find((item) => item.toyId === parseInt(id));
  const toyT = Array.isArray(toys) ? toys.find((t) => t.id === id) : null;
  const [name, setName] = useState(user?.displayName || "");
  const [email, setEmail] = useState(user?.email || "");
  const { loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-base-200">
        <span className="loading loading-infinity text-primary custom-loader"></span>

        <style>
          {`
      .custom-loader {
        width: 100px !important;
        height: 100px !important;
      }
    `}
        </style>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    Swal.fire({
      title: "Success!",
      text: "Your 'Try Now' request has been submitted!",
      icon: "success",
      confirmButtonText: "OK",
    });
  };

  return (
    <>
      <Helmet>
        <title>
          {toyT ? `${toy.name} | ToyTopia` : "Toy Not Found | ToyTopia"}
        </title>
      </Helmet>

      {toyT ? (
        <>
          <p>Toy not found</p>
        </>
      ) : (
        // <div className="max-w-4xl mx-auto my-10 bg-white p-6 rounded-xl shadow-lg">
        //   <div className="flex flex-col md:flex-row items-center gap-6">
        //     <img
        //       src={toy.pictureURL}
        //       alt={toy.toyName}
        //       className="w-72 rounded-lg shadow"
        //     />

        //     <div>
        //       <h2 className="text-3xl font-bold text-gray-800">
        //         {toy.toyName}
        //       </h2>
        //       <span className="text-gray-600 mt-2">{toy.description}</span>

        //       <div className="mt-4 space-y-1 text-gray-700">
        //         <span>
        //           <span>Price:</span> ${toy.price}
        //         </span>
        //         <p className="flex items-center gap-1">
        //           Rating: <FaStar className="text-yellow-300" /> {toy.rating}
        //         </p>
        //         <span>
        //           <span>Available:</span> {toy.availableQuantity}
        //         </span>
        //         <span>
        //           <span>Category:</span> {toy.subCategory}
        //         </span>
        //         <span>
        //           <span>Seller:</span> {toy.sellerName}
        //         </span>
        //         <span>
        //           <span>Email:</span> {toy.sellerEmail}
        //         </span>
        //       </div>
        //     </div>
        //   </div>

        //   {/* Try Now Form */}
        // <div className="mt-8 border-t pt-6">
        //   <h3 className="text-xl font-semibold mb-4">Try Now</h3>
        //   <form onSubmit={handleSubmit} className="space-y-4">
        //     <input
        //       type="text"
        //       value={name}
        //       onChange={(e) => setName(e.target.value)}
        //       placeholder="Your Name"
        //       className="input input-bordered w-full"
        //       required
        //     />
        //     <input
        //       type="email"
        //       value={email}
        //       onChange={(e) => setEmail(e.target.value)}
        //       placeholder="Your Email"
        //       className="input input-bordered w-full"
        //       required
        //     />
        //     <button type="submit" className="btn btn-primary w-full">
        //       Try Now
        //     </button>
        //   </form>
        // </div>
        // </div>
        <div className="">
          <div className="max-w-11/12 mx-auto my-4 md:grid grid-cols-1  items-center md:grid-cols-2 gap-8 ">
            {/* MAIN BIG IMAGE */}
            <div className="col-span-1 flex justify-center items-center">
              <img
                src={toy.pictureURL}
                alt={toy.toyName}
                className="w-full max-h-6/6 object-contain mt-0 "
              />
            </div>

            {/* PRODUCT INFO */}
            <div className="space-y-4">
              <h1 className="text-2xl font-bold mt-4">{toy.toyName}</h1>

              {/* Rating */}
              <p className="flex items-center text-yellow-500">
                {toy.rating}
                <span className="text-sm text-blue-600 ml-2">
                  {toy.sellerName}
                </span>
              </p>

              {/* Price */}
              <p className="text-3xl font-bold text-red-600">$ {toy.price}</p>
              <p className="text-gray-500 text-sm">Ex Tax: {toy.price + 1} </p>

              {/* Stock */}
              <p className="text-green-600 font-semibold flex items-center gap-2">
                <GoCheck /> IN STOCK
              </p>

              {/* Product Info */}
              <ul className="text-gray-700 space-y-1 text-sm">
                <li>
                  <strong>Available Quantity :</strong> {toy.availableQuantity}
                </li>

                <li>
                  <strong>Category : {toy.Category}</strong>
                </li>
              </ul>

              {/* Buttons */}
              {/* <div className="flex gap-4 mt-6">
                <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 font-semibold rounded">
                  ADD TO CART
                </button>

                <button className="bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 font-semibold rounded">
                  অর্ডার করুন
                </button>
              </div> */}

              <div className="mt-8 border-t pt-6">
                <h3 className="text-xl font-semibold mb-4">Try Now</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="input input-bordered w-full"
                    required
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email"
                    className="input input-bordered w-full"
                    required
                  />
                  <button type="submit" className="btn btn-primary w-full">
                    Try Now
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div className="w-11/12 mx-auto bg-[#f0f2f5] py-8 my-4 rounded-xl">
            <h2 className="text-2xl text-center font-bold mb-4 px-4">
              Description
            </h2>
            <h2 className="text-xl text-center p-4">{toy.description}</h2>
          </div>
        </div>
      )}
    </>
  );
};

export default ToyDetails;
