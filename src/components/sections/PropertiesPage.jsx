import React from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import PropertiesSection from "./PropertiesSection";
import { translations } from "../../data/constants";

const PropertiesPage = ({ propertiesData, user }) => {
    const content = translations["EN"]; // Or handle language state here

    return (
        <div className="bg-black min-h-screen">
            {/* Navbar for navigation */}
            <Navbar lang="EN" content={content} user={user} />
            
            {/* Add extra padding so it's not hidden behind the fixed navbar */}
            <div className="pt-24 md:pt-32">
                <PropertiesSection 
                    properties={propertiesData} 
                    user={user} 
                    content={content} 
                />
            </div>

            <Footer content={content} />
        </div>
    );
};

export default PropertiesPage;