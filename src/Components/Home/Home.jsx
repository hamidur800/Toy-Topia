import React, { use } from "react";
import { AuthContext } from "../../provider/AuthProvider";
import Slider from "../Slider/Slider";
import { Link, useLoaderData } from "react-router";
import { FaStar } from "react-icons/fa";
import { Helmet } from "react-helmet";

function Home() {
  const { loading } = use(AuthContext);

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

  const hometoys = useLoaderData();
  const uniqueCategories = [...new Set(hometoys.map((item) => item.Category))];
  console.log(uniqueCategories);
  const categoryImages = [
    "https://i.ibb.co/Pvr998xT/1-removebg-preview.png",
    "https://i.ibb.co/d49PnHTk/s-t-removebg-preview.png",
    "https://i.ibb.co/vSk4zHN/E-t-removebg-preview.png",
    "https://i.ibb.co/yF9qmnYq/m-t-removebg-preview.png",
  ];

  return (
    <>
      <Helmet>
        <title>Home | ToyTopia</title>
      </Helmet>
      <div className="">
        <Slider></Slider>
        {/* Popular Toys */}
        <>
          <div className="text-center">
            <h2 className="text-4xl font-bold py-16">Popular Toys</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6 w-11/12 mx-auto">
            {hometoys.map((hometoy) => (
              <div
                key={hometoy.toyId}
                className="card bg-base-100 shadow-xl hover:-translate-y-2 transition-all duration-200 justify-around hover:shadow-blue-600"
              >
                <figure>
                  <img
                    src={hometoy.pictureURL}
                    alt={hometoy.toyName}
                    className="h-52 w-full object-cover"
                  />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{hometoy.toyName}</h2>
                  {/* <p>availableQuantity : {hometoy.availableQuantity}</p> */}
                  <p>
                    Price:{" "}
                    <span className="text-red-500 font-medium">
                      $ {hometoy.price}
                    </span>
                  </p>

                  <Link to={`/ToyDetails/${hometoy.toyId}`}>
                    <button className="btn w-full btn-primary mt-10">
                      View More
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center w-full ">
            <div className="mt-5">
              <Link to="/Alltoys" className="btn bg-[#6453F7] text-[#ffffff]">
                View More
              </Link>
            </div>
          </div>
        </>

        {/* Featured Categories */}

        <>
          <div className="">
            <h2 className="text-4xl text-center font-bold py-16">
              Featured Categories
            </h2>
            <div className="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
              {uniqueCategories.map((category, index) => (
                <div
                  key={index}
                  className="w-full max-w-[380px] mx-auto bg-white rounded-2xl shadow-md p-6 
      flex items-center gap-5 relative overflow-hidden group cursor-pointer"
                >
                  <div
                    className="absolute bottom-0 right-0 w-20 h-20 bg-primary text-white rounded-tl-full opacity-95
        transition-all duration-500 ease-out
        group-hover:w-full group-hover:h-full group-hover:rounded-none "
                  ></div>

                  <img
                    src={categoryImages[index]}
                    alt="Category"
                    className="w-24 h-24 object-contain z-10 transition duration-300 group-hover:scale-105"
                  />

                  <div className="z-10">
                    <h3 className="text-xl font-semibold text-black group-hover:text-white transition duration-300">
                      {category}
                    </h3>
                    <p className="text-sm text-gray-800 group-hover:text-gray-200 transition duration-300">
                      Up to 20% OFF
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>

        {/*  Why Choose Us */}
        <section className="">
          <div className=" text-center">
            <h2 className="text-4xl font-bold py-16">Why Choose Us</h2>
            <div className="grid w-11/12 mx-auto sm:grid-cols-2 md:grid-cols-4 gap-8">
              {[
                {
                  title: "Premium Quality Toys",
                  desc: "We offer safe, durable, and child-friendly toys from trusted brands.",
                },
                {
                  title: "Age-Wise Categories",
                  desc: "Find toys perfectly matched for your child’s age and development stage.",
                },
                {
                  title: "Fast & Safe Delivery",
                  desc: "Quick door-step delivery with secure packaging for every toy.",
                },
                {
                  title: "Affordable Prices",
                  desc: "Exciting deals, discounts, and budget-friendly toys for all kids.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-6 shadow-xl border-1 border-blue-600 hover:shadow-blue-600 hover:border-none transition-all  duration-200 rounded-xl"
                >
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="">
          <div className="w-11/12 mx-auto text-center">
            <h2 className="text-4xl font-bold py-16">Happy Clients</h2>
            <div className="grid  sm:grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  name: "Maya Rahman",
                  quote:
                    "ToyTopia থেকে নেওয়া educational toys গুলো আমার বাচ্চার creativity অনেক বাড়িয়ে দিয়েছে!",
                },
                {
                  name: "Arif Chowdhury",
                  quote:
                    "Quality toys at a great price! Delivery ও খুব দ্রুত পেয়েছি। Highly satisfied.",
                },
                {
                  name: "Jannatul Mim",
                  quote:
                    "Safe materials আর Filtering functionality থাকায় shopping করা খুব সহজ হয়েছে।",
                },
                {
                  name: "Tanvir Islam",
                  quote:
                    "Birthday gift কিনেছিলাম—অনেক সুন্দর প্যাকেজিং, বাচ্চা ভীষণ খুশি!",
                },
              ].map((t) => (
                <div
                  key={t.name}
                  className="shadow-xl hover:shadow-xl hover:shadow-gradient transition-all border  duration-200  p-6 text-center rounded-2xl"
                >
                  <p className="italic text-gray-400 mb-3">“{t.quote}”</p>
                  <h4 className="font-semibold text-rose-500">{t.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;
