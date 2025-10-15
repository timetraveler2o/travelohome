import React from 'react';
import { CertifiedIcon, SecurePaymentIcon, QuickResponseIcon, NoHiddenChargesIcon } from '../constants';

const infoItems = [
    { icon: <CertifiedIcon />, text: 'Certified Company' },
    { icon: <SecurePaymentIcon />, text: 'Secure Payment Methods' },
    { icon: <QuickResponseIcon />, text: 'Quick Response To Queries' },
    { icon: <NoHiddenChargesIcon />, text: 'No Hidden Charges' },
];

const InfoBar: React.FC = () => {
    return (
        <section className="bg-white py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {infoItems.map((item, index) => (
                        <div key={index} className="text-center flex flex-col items-center">
                            {item.icon}
                            <h4 className="font-semibold text-slate-700 mt-2">{item.text}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InfoBar;