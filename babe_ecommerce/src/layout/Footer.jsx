import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Footer = () => {
    const navigate=useNavigate()
    const userId=localStorage.getItem("userId")
    return (
        <footer className="bg-white text-black px-6 lg:px-20 pt-12 pb-6">
            {/* Footer Main Content */}
            <div className="flex flex-col md:flex-row justify-between gap-10 text-sm">
                {/* Brand Info */}
                <div className="md:w-1/4">
                    <h3 className="text-lg font-bold integral">SHOP.CO</h3>
                    <p className="text-gray-800 mt-3">
                        We use clothes to express your style and which you’re proud to wear. From women to men.
                    </p>

                    {/* Social Icons */}
                    <div className="flex gap-4 mt-6 text-xl text-gray-600">
                        <a href="#" aria-label="Facebook ">
                            <i className="fab fa-facebook text-black"></i>
                        </a>
                        <a href="#" aria-label="Twitter">
                            <i className="fab fa-twitter text-black"></i>
                        </a>
                        <a href="#" aria-label="Instagram">
                            <i className="fab fa-instagram text-black"></i>
                        </a>
                        <a href="#" aria-label="LinkedIn">
                            <i className="fab fa-linkedin text-black"></i>
                        </a>
                    </div>

                </div>

                {/* Footer Links */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full md:w-3/4 ">
                    <div>
                        <h4 className="font-semibold mb-4 satosi_regular">COMPANY</h4>
                        <ul className="space-y-3 text-gray-800  p-0 satosi_light ">
                            <li>About</li>
                            <li>Features</li>
                            <li>Works</li>
                            <li>Career</li>
                            <li className="cursor-pointer" onClick={()=>{
                                if(userId){
                                   navigate("/become_seller", { state: { userId } });
                                }else{
                                    navigate("/signup")
                                }
                                }}>  Become a Seller</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 satosi_regular ">HELP</h4>
                        <ul className="space-y-3 text-gray-800 p-0 satosi_light ">
                            <li>Customer Support</li>
                            <li>Delivery Details</li>
                            <li>Terms & Conditions</li>
                            <li>Privacy Policy</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 satosi_regular ">FAQ</h4>
                        <ul className="space-y-3 text-gray-800 p-0 satosi_light ">
                            <li>Account</li>
                            <li>Manage Deliveries</li>
                            <li>Orders</li>
                            <li>Payment</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 satosi_regular ">RESOURCES</h4>
                        <ul className="space-y-2 text-gray-800 satosi_light p-0 ">
                            <li>Free eBooks</li>
                            <li>Development Tutorial</li>
                            <li>How-to Blog</li>
                            <li>YouTube Playlist</li>
                        </ul>
                    </div>
                </div>

            </div>

            {/* Footer Bottom */}
            <div className="mt-12 border-t border-gray-300 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-800 text-sm gap-4">
                <p>Shop.co © 2000–2025. All Rights Reserved</p>
                <div className="flex gap-4">
                    <img src="https://images.seeklogo.com/logo-png/29/2/visa-logo-png_seeklogo-299317.png" alt="Visa" className="h-10 w-20" />
                    <img src="https://www.shutterstock.com/image-vector/paypal-multinational-financial-technology-payment-260nw-2276341185.jpg" alt="Paypal" className="h-10 w-20" />
                    <img src="https://www.svgrepo.com/show/303191/apple-pay-logo.svg" alt="MasterCard" className="h-10 w-20" />
                    <img src="https://download.logo.wine/logo/Google_Pay/Google_Pay-Logo.wine.png" alt="Apple Pay" className="h-10 w-20" />
                </div>
            </div>
        </footer>

    );
};

export default Footer;
