"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
//import axios from "axios";
export default function Login() {
  const router = useRouter();
  const [isChecked, setIsChecked] = useState(false);
  const [error , setError] = useState(null)
  const [value, setValue] = useState({
    email: "",
    password: "",
  });
  const [password, setPassword] = useState(false);

  const handleChange = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
  };

  //api call
  const HandleSubmit = (e) => {
    e.preventDefault();
    try {
      // const res = await axios.post("/api/login", credentials);
      // console.log(res.data);
       if (!isChecked) {
      alert("Remember");
      return;
    }
      router.push("/dashboard");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <section className="bg-[#f8f8f0] w-full max-xl:flex max-xl:justify-center flex flex-col md:flex-row place-items-center   ">
      {/* Left Side: Form Section */}
      <div className="flex justify-center py-10  xl:items-center   w-full order-2 md:order-1">
        <form className="w-[90%] max-w-[515px]" onSubmit={HandleSubmit}>
             <h1 className="text-3xl md:text-5xl text-[#96DD7C] mb-3">Login</h1>
        <p className="text-[#313131] mb-10">Login to access your account</p> 
        {/* Email */}
          <div className="mb-6">
            <fieldset className="border border-gray-400 rounded px-4 pt-1 pb-3">
                <legend className="text-sm text-gray-700 px-1">Email</legend>
                <input
                type="email"
                id="email"
                name="email"
                value={value.email}
                onChange={handleChange}
                placeholder="john.doe@gmail.com"
                required
                className="w-full text-base text-gray-800 outline-none"
                />
            </fieldset>
            </div>

          {/* Password */}
          <div className="mb-6">
            <fieldset className="border border-gray-400 rounded px-4 pt-1 pb-3">
                <legend className="text-sm text-[#355B3E] px-1">Password</legend>
                <div className="flex items-center">
                <input
                    type={password ? "text" : "password"}
                    id="password"
                    name="password"
                    value={value.password}
                    onChange={handleChange}
                    placeholder="1235678g"
                    required
                    className="w-full text-base text-gray-800 outline-none pr-2"
                />
                <button
                    type="button"
                    onClick={() => setPassword(!password)}
                    className="ml-2"
                >
                    <Image
                    src={password ? "/icons/show.svg" : "/icons/hide.svg"}
                    alt="show/hide"
                    width={24}
                    height={24}
                    />
                </button>
                </div>
            </fieldset>
            </div>

          {/* Remember me */}
          <div className="flex justify-between items-center mb-[24px]">
            <div className="flex items-center gap-x-[8px]">
              <input
                type="checkbox"
                name="checkbox"
                checked={isChecked}
                onChange={() => setIsChecked(!isChecked)}
                className="w-[16px] h-[16px] cursor-pointer"
              />
              <p className="text-[#355B3E] text-[16px] font-inter font-reguler">
                Remember me
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => router.push("/forgot-password")}
                className="text-[#F20E06] underline text-[16px] font-inter font-reguler cursor-pointer"
              >
                Forgot Password
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-[100%] py-2 mb-[8px] bg-[#96DD7C] text-white text-[22px] poppins-medium cursor-pointer"
          >
            Login
          </button>

        </form>
      </div>

      {/* Right Side: Placeholder Section */}
      <div
        className=" xl:flex justify-center items-center bg-cover bg-center w-full  md:min-h-screen py-5 md:py-10 order-1 md:order-2"
        style={{ backgroundImage: "url(/assets/login.svg)" }}
      >
        <div className="text-center">
          <p className="text-3xl md:text-[62px] font-semibold md:leading-[76px] text-[#FFFFFF]">
           Welcome
          </p>
          <p className="text-[#888888] text-sm md:text-[14px] poppins-regular md:leading-7 mt-2 mb-[17px]">
            Lorem ipsum, placeholder or dummy text used in typesetting and
            <br className="hidden md:block" /> graphic design for previewing layouts.
          </p>

        </div>
      </div>
    </section>
  );
}
