export interface EnquiryData {
  name: string;
  email: string;
  phone: string;
  flyingFrom: string;
  flyingTo: string;
  departureDate: string;
  returnDate?: string;
  travelType: 'one-way' | 'round-trip';
  passengers: {
    adults: number;
    children: number;
    infants: number;
  };
  budget: string;
  message?: string;
}

export const generateAgentEmailTemplate = (data: EnquiryData): string => {
  const totalPassengers = data.passengers.adults + data.passengers.children + data.passengers.infants;
  
  return `
🛫 NEW FLIGHT ENQUIRY RECEIVED
================================

📋 CUSTOMER INFORMATION
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}

✈️ FLIGHT DETAILS
Flying From: ${data.flyingFrom}
Flying To: ${data.flyingTo}
Travel Type: ${formatTravelType(data.travelType)}
Departure Date: ${new Date(data.departureDate).toLocaleDateString('en-US', { 
  weekday: 'long', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
})}${data.returnDate ? `\nReturn Date: ${new Date(data.returnDate).toLocaleDateString('en-US', { 
  weekday: 'long', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
})}` : ''}

👥 PASSENGERS
Adults: ${data.passengers.adults}
Children (2-11 years): ${data.passengers.children}
Infants (Under 2): ${data.passengers.infants}
Total Passengers: ${totalPassengers}

💰 BUDGET
${data.budget ? formatBudget(data.budget) : 'Not specified'}

💬 ADDITIONAL MESSAGE
${data.message || 'No additional message provided'}

⏰ ENQUIRY RECEIVED
${new Date().toLocaleDateString('en-US', { 
  weekday: 'long', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
})}

---
This enquiry was submitted through the TraveloHome website.
Please respond to the customer within 2-4 hours as promised.
`.trim();
};

export const generateCustomerConfirmationTemplate = (data: EnquiryData): string => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Enquiry Confirmation</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f8f9fa;
        }
        .container {
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: 600;
        }
        .content {
            padding: 30px;
        }
        .success-icon {
            font-size: 48px;
            margin-bottom: 15px;
        }
        .confirmation-box {
            background: #d4edda;
            border: 1px solid #c3e6cb;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            text-align: center;
        }
        .next-steps {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
        }
        .step {
            display: flex;
            align-items: center;
            margin: 15px 0;
        }
        .step-number {
            background: #667eea;
            color: white;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
            margin-right: 15px;
            flex-shrink: 0;
        }
        .footer {
            background: #343a40;
            color: white;
            padding: 20px;
            text-align: center;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="success-icon">✅</div>
            <h1>Thank You, ${data.name}!</h1>
            <p>Your flight enquiry has been received successfully</p>
        </div>
        
        <div class="content">
            <div class="confirmation-box">
                <h3 style="margin: 0 0 10px 0; color: #155724;">Enquiry Confirmed</h3>
                <p style="margin: 0; color: #155724;">
                    We've received your request for flights from <strong>${data.flyingFrom}</strong> to <strong>${data.flyingTo}</strong>
                </p>
            </div>

            <div class="next-steps">
                <h3 style="margin: 0 0 20px 0; color: #667eea;">What happens next?</h3>
                
                <div class="step">
                    <div class="step-number">1</div>
                    <div>
                        <strong>Review & Analysis</strong><br>
                        Our travel experts will analyze your requirements and search for the best available options.
                    </div>
                </div>
                
                <div class="step">
                    <div class="step-number">2</div>
                    <div>
                        <strong>Personalized Quotes</strong><br>
                        We'll prepare customized flight options with competitive prices and convenient schedules.
                    </div>
                </div>
                
                <div class="step">
                    <div class="step-number">3</div>
                    <div>
                        <strong>Direct Contact</strong><br>
                        Our dedicated team will contact you within 2-4 hours with the best travel deals and discounted fares.
                    </div>
                </div>
            </div>

            <p style="text-align: center; margin: 30px 0;">
                <strong>Need immediate assistance?</strong><br>
                Call us at <a href="tel:+1234567890" style="color: #667eea; text-decoration: none;">+1 (234) 567-8900</a><br>
                or email <a href="mailto:support@travelohome.com" style="color: #667eea; text-decoration: none;">support@travelohome.com</a>
            </p>
        </div>

        <div class="footer">
            <p><strong>TraveloHome</strong> - Your trusted travel partner</p>
            <p>Making your travel dreams come true with unbeatable prices and exceptional service</p>
        </div>
    </div>
</body>
</html>
  `.trim();
};

export const formatTravelType = (type: string): string => {
  switch (type) {
    case 'one-way':
      return 'One Way';
    case 'round-trip':
      return 'Round Trip';
    default:
      return type;
  }
};

export const formatBudget = (budget: string): string => {
  const budgetMap: { [key: string]: string } = {
    'under-500': 'Under $500',
    '500-1000': '$500 - $1,000',
    '1000-2000': '$1,000 - $2,000',
    '2000-5000': '$2,000 - $5,000',
    'above-5000': 'Above $5,000',
    'flexible': 'Flexible Budget'
  };
  
  return budgetMap[budget] || budget;
};