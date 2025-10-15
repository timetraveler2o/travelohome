import { ContentItem } from './types';

interface LegalContent {
    title: string;
    content: ContentItem[];
}

export const privacyPolicy: LegalContent = {
    title: 'Privacy Policy',
    content: [
        { type: 'h3', text: 'Products offered by Flight Desk India:' },
        { type: 'p', text: 'Flight Desk India collects some of you data in the course of the time that you visit the website. We believe that you have read and agreed upon the below stated privacy policy and approaches that we follow while you use the website.' },
        { type: 'p', text: 'The data collection is only on the grounds of having the ability to enhance your internet experience. We gather the data entered by you on the website like your location, name and contact information. In certain cases, we may store charging data including its expiry date, card holder’s name, and the debit card / credit card number. Aside from the data, for example your seat choices, dinner choices ,successive travel or lodging information, along with other predispositions, we might store your trip inclinations sooner or later. Besides, we might gather data that is sourced in the alluding website which directed you here, internet applications being used and IP addresses.' },
        { type: 'p', text: 'This Privacy Policy does not assure a control within the information accumulated by outside organizations serving or promoting advertisements.' },
        { type: 'h3', text: 'Getting data from alternate sources' },
        { type: 'p', text: 'In addition, we gather data about your activities on collaborating or partner websites with an end goal to improve your experience with us.' },
        { type: 'h3', text: 'Programmed information' },
        { type: 'p', text: 'Programmed data is gathered by us about your P.C, that’s Personal PC or tablet, at whatever stage you visit our organization’s website. Programmed data, include Referring site, IP address and Internet program programming.' },
        { type: 'h3', text: 'Outer Links' },
        { type: 'p', text: 'When directed to a site other than www.flightdeskindia.com that is not under the dominion of this Privacy Policy, we won’t be accountable for the entrance or control under their security policies and policies. We therefore, encourage you to examine third party websites for their privacy policies before they are used by you.' },
        { type: 'h3', text: 'How can we use your data?' },
        { type: 'p', text: 'We utilize particularly sensitive payment information, to process travel services purchases which you would have produced through our website. Data used and is stored for providing travel affirmations on your own orders and for future travel notices, warnings and offers that might interest you. We may also use it for dealing with your prospect website visits, record reacting to your own questions and regulating your involvement with Flight Desk India Your inclinations.' },
        { type: 'h3', text: 'How do we use your data?' },
        { type: 'p', text: 'As a customer, you can choose not to share the information which we request and opt outfrom our services. You could change the data you provide to us or the traveling buys you make on our site. You can find controls and your options in the help section of our website. Nevertheless, once we procure customer information, it’s to make sure that they have a fantastic experience with their travel bookings plus they get the Ideal potential , personalized arrangements created against their purchases.' },
        { type: 'p', text: 'Our website employs some security systems and processes that will help ensure maximum potential protection of personal data provided by you. It is still unlikely to procure 100% of the information we get due to multiple party transactions. However, you can make certain that we have put in the Ideal efforts for the security of your data. Our firewalls and disturbance recognition frameworks that are installed affirm disallowance of unapproved individuals.' },
        { type: 'h3', text: 'Who do we share your information with?' },
        { type: 'p', text: 'Your information may be shared by us only when necessary:' },
        {
            type: 'ol', items: [
                'The service suppliers like those providing carriers, accommodation, auto rentals, travels etc., to make sure your travel prerequisites are taken care of. We hold the manner in which they utilize some of the data shared and no immediate control over our providers. We recommend you to examine the Privacy Policies of the supplier you take services from.',
                'Third-party dealers who supply facilities on the web site for instance, the one which provides payment processing and card handling, customer administration, promotions and others.',
                'Our company collaborators who might be involved in supplying our services and products together with us.'
            ]
        },
        { type: 'h3', text: 'Safety of Children' },
        { type: 'p', text: 'We do not provide traveling benefits or products to children under the age of 13, with no parental assent. No data is employed for purposes other than for specifically responding to their reservations.' },
        { type: 'h3', text: 'Data about secondary Passengers' },
        { type: 'p', text: 'In scenarios where you pose for another person’s travel’s service purchases, then you will provide the passenger as well as information about yourself you are currently organizing the travel for.' },
    ]
};

export const disclaimer: LegalContent = {
    title: 'Disclaimer',
    content: [
        { type: 'p', text: 'We shall not be associated or considered as an airline or an ally of any of the airlines. The branding done under our name is only for communicative purposes and does not signify our involvement with any of the airlines or any other organization. Therefore,' },
        {
            type: 'ul', items: [
                'flightdeskindia.com shall not be liable to perform the services, in the case of a failure on the part of the suppliers, including but not restricted to services like airlines, hotels, car rentals, railroads, cruise lines, offered by agencies, tour operators, and consolidators.',
                'flightdeskindia.com does not ensure the services provided by any of the suppliers, nor does it assure the financial position of such suppliers or refund to be made as a result of their financial positions for any of the losses experienced by customers.',
                'We do not have a control over and assume no liability for the activities of the suppliers, so cancellation of the already issued tickets may involve a penalty over refunds.',
                'in case that a supplier defaults prior to providing a service to the customer who has made the payment, the sole recourse for reimbursement shall lie with the defaulting supplier or the insurance covering such defaults, if any. Also, in such cases where a supplier defaults before providing the services, a customer can pursue any resort, as permitted by law, for refund from the supplier.',
                'flightdeskindia.com shoulders no accountability for service actions performed outside the control of Verto Travels or its employees. We shall not be liable for any act of error, injury, omission, damage, loss, accident, delay, irregularity, non-performance or any consequence thereof, which may have arised as a result of neglect or evasion by any of the suppliers of the respective travel products.',
                'flightdeskindia.com acts merely as a bureau providing value added travel facilities to consumers and retail travel agents, which makes it non-liable for any fluctuation or change in price, booking or schedule for any of the travel services, which may occur following payment for such services..',
                'Although some tickets might have a Bulk fare or a specific value printed on them, which may be dissimilar (lower or higher) to the fare collected, flightdeskindia.com has no control over the printed prices on the tickets and should not be held responsible for a difference.',
                'Discounts offered on the website will be subject to factors such as the Airline used, destination, class of service, time of the year, flight load, minimum stay requirements and the advance notice provided.',
                'flightdeskindia.com does not validate, promote or endorse any external products and services which may or may not be advertised on the website by outside advertisers.',
                'flightdeskindia.com authorizes that it offers the highest standards of travel products and service in the trade and practices right care in selecting suppliers, so as to ensure maximum safety against such defaults to our customers. Please refer to our Terms and Conditions for more details.'
            ]
        }
    ]
};

export const termsAndConditions: LegalContent = {
    title: 'Terms & Conditions',
    content: [
        { type: 'h3', text: 'Flight Booking' },
        {
            type: 'ol', items: [
                'Once bought, flight tickets are considered non refundable and non-transferable. All government expenses will also be non-refundable.',
                'Flight booking prices exclude baggage and carry-on charges as well as additional charges of this carrier.',
                'Passages are not insured before ticketed, and changes in name are not allowed prior to that.',
                'All advancements requested in a booking are accountable to access, employee principles and extra expenses.',
                'All travelers must uphold their travel advice is present and legitimate.'
            ]
        },
        { type: 'p', text: 'Kindly read through the critical details on aircrafts liability limitations and our carrier Fare Rules below the stipulations. Luggage Rules and Charges Extra charges on additional bags and gears can apply for various carriers. We recommend that you contact the provider directly to affirm their distinct luggage rules and fees. All seats are assigned on a solicitation foundation. We suggest you have a take a look at our”Improved Seat Assignment Program” for seating distribution details.' },
        { type: 'h3', text: 'Voluntary Changes' },
        { type: 'p', text: 'Although most applications issued at Verto Travels take changes into consideration, all changes are subject to access, carrier rules, additional fees, fare gaps and program changes. The aircraft has final approval rights in regards to these changes since these might necessitate the issuance of tickets according to distinct air carrier’s approach.' },
        { type: 'h3', text: 'Involuntary Changes' },
        { type: 'p', text: 'At some point, the carriers can also roll out changes to your planned flight schedule when the carrier might or might not irritate us with a practical alternative. In the event they do, then we shall send you an e-mail with the developments as well as the alternative options put forth. Nonetheless, in the other scenario, your booking shall be assisted with the Finest possible choice by one of our specialists.' },
        { type: 'h3', text: 'International Flights' },
        { type: 'p', text: 'We advise that you register at the ticket counter at least three hours before the flight’s draw off timeearlier if travelling with kids. The aircrafts reserve the authority to refuse boarding to travellers who don’t enroll at the ticket counter or death gate before the announced time.' },
        { type: 'h3', text: 'Travel permit/Visa' },
        { type: 'p', text: 'For global journeys, you need to take at all of your travel documents including the ticket, travel visas, Schengen Visas, identification proofs and alternative permits. Also ensure that your travel license is valid for 6 weeks from your birth date.' },
        { type: 'h3', text: 'Online Check-In and flight details' },
        { type: 'p', text: 'For those who wish to check in for their flights online and obtain their tickets can click the ‘Airport Check In’ link on our website. Additionally, you can check all your up-to-the-minute flight information such as the program, seat alignment, and ticket status on our Assess My Navigation page.' },
        { type: 'h3', text: 'Travel Deals' },
        { type: 'p', text: 'Join our newsletter when you haven’t already to receive our recent deals before anyone else along with great deals on travel. flightdeskindia.com authorizes that it offers the highest standards of travel products and service in the trade and practices right care in selecting suppliers, so as to ensure maximum safety against such defaults to our customers. Please refer to our Terms and Conditions for more details.' }
    ]
};

export const refundPolicy: LegalContent = {
    title: 'Refund Policy',
    content: [
        { type: 'p', text: 'All Bookings made Through flight desk India are Absolutely Non Refundable & Any Cancellation, If Occurs will be Considered Non Refundable, But all reservations will be Amendable so Bookings can be amended by paying a Penalty + Airline Charges + Fare Difference which may vary from booking to booking. To amend/cancel your ticket offline, contact flight desk India Customer Support Team 24×7 at 7347427102 (TOLL FREE). Please refer to airline specific amendment and cancellation policy while using flight desk India.' },
        { type: 'h3', text: 'What are the cancellation/amendment charges?' },
        { type: 'p', text: 'Cancellation and/or amendment of airline tickets shall at all times be subject to fees/charges/levies/payments as may be levied/payable to the relevant airline/carrier in accordance with such relevant airline/carrier cancellation/refund policy. Prior to booking tickets, you must acquaint yourself with the relevant airline/carrier cancellation/refund policy with respect to the ticket to be booked by you. Any cancellation/amendment fees/charges/levies/payments levied by/payable to the relevant airline shall be to your account. Except to the extent stated in the individual airline/carrier terms and conditions or otherwise applicable to specific tickets booked/issued, cancellation fee are payable as follows. To amend/cancel your ticket offline, contact flight desk India Customer Care at 7347427102. For all offline cancellation of flights, over and above the airline’s own cancellation charge will apply. While for international flight bookings a standard fee per person would be charged, over and above the airline’s own cancellation charge.The customer must read individual airline specific terms and conditions in order to find out if the ticket proposed to be booked/purchased is subject to any additional cancellation fee or charge and flight desk India assumes no liability whatsoever in this regard.' }
    ]
};

export const cancellationPolicy: LegalContent = {
    title: 'Cancellation Policy',
    content: [
        { type: 'p', text: 'To make it transparent and in order to avoid any misunderstanding on the part of customer and Explore My Travel, we present this cancellation policy document which will be applicable on the bookings made with Flightdesk India.' },
        { type: 'p', text: 'No matter how well we plan, unavoidable circumstances at times make us change/cancel our travel bookings. Though we would like to take a considerate view on rescheduling /cancellation of your booking made with us but given hotel, airline and other supplier limitations, and the kind of industry we operate in, we are obligated to charge the cancellation fees as per the cancellation policy below:' },
        { type: 'h3', text: 'Flight Tickets Cancellation Fee' },
        { type: 'p', text: '(a) In case of cancellation/date change of flight tickets, respective airline’s cancellation policy will apply' },
        { type: 'p', text: '(b) Our Cancellations and Alterations Policies vary by Service and/or Trip sold. They are viewable in writing prior to purchase via email delivered to the purchaser. If those are unclear, please talk to one of our agents at the time of sale or at any other time prior to purchase.' },
        { type: 'p', text: '(c) Important: All bookings of airline tickets, & vacation packages are non-refundable generally unless specifically described otherwise. Any alteration, transfer, or cancellation relating to airfare, or dynamic packages (flight + hotel) which affect the booked flight(s), will involve charges up to the price of the air tickets bought including, without limitation, all fees, taxes, and charges. All cancellations must be done over the phone only. We can accept refund requests only if the following conditions have been met:' },
        {
            type: 'ol', items: [
                'Only if the fare rules provide for cancellation and refundse',
                'It is not “no show” situation (most “no show” bookings are in-eligible for any waiver from suppliers for refund processing)',
                'we are able to receive waivers from suppliers to process the requested cancellation and refund'
            ]
        },
        { type: 'p', text: 'All refund requests are processed in a set format. Once your cancellation request has been submitted with our customer care agent, you will get an email notification acknowledging your request . This acknowledgement does not automatically qualify you for a refund. Based upon the fare rule we work with the airline or other involved suppliers to generate a waiver and process the refund if fare rules allow. Cancellation vary as per fare rules, Refunds may take up to 4-6 business weeks to process.' },
        { type: 'p', text: '(d) Lowest Fare Promise: In the unlikely event that you find a lower fare on any other U.S.based website within 4 hours of booking with Explore My Travel, we will credit or refund you the difference. Should you contact us after 4 hours but no later than 24 hours, we will give you a US$50.00 discount on your future booking at Explore My Travel. The Low Fare Promise is strictly subject to availability at the time of the booking.' },
        { type: 'h3', text: 'Hotel Booking Cancelation Fee' },
        { type: 'p', text: '(a) In case of cancellation/date change of hotel booking, respective hotel’s cancellation policy will apply.' },
        { type: 'p', text: '(b) Apart from the respective hotel’s cancellation charges, Explore My Travel charges an amount of $10 per room for domestic and $20 per room for international.' },
        { type: 'h3', text: 'Holiday Packages Cancellation Fee' },
        { type: 'p', text: '(a) 30 days or more before departure: 25% of total cost.' },
        { type: 'p', text: '(b) 29 – 20 days before departure: 50% of total cost' },
        { type: 'p', text: '(c) Less than 19 days before departure: 100% of total cost.' }
    ]
};
