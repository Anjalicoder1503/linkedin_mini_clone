import React from "react";

const Footer = () => {
  return (
    <div className="w-[100%] bg-gray-200 flex justify-center">
      <div className="md:p-3 w-[100%] flex flex-col items-center py-4">
        <div className="flex gap-1 items-center cursor-pointer">
          <h3 className="text-blue-800 font-bold text-xl">Linked</h3>
          <img
            src={
              "https://tse2.mm.bing.net/th/id/OIP.B7qfrT-NsO5g3m3xkkZAMwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
            }
            alt="LinkedInLogo"
            className="w-5 h-5"
          />
        </div>
        <div className="text-sm">@Copyright 2026</div>
      </div>
    </div>
  );
};

export default Footer;
