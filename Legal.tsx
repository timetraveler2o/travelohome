import React from 'react';
import LegalPage from './LegalPage';
import { 
    privacyPolicy, 
    disclaimer, 
    termsAndConditions, 
    refundPolicy, 
    cancellationPolicy 
} from '../legalContent';

interface LegalProps {
    pageSlug: string;
}

const Legal: React.FC<LegalProps> = ({ pageSlug }) => {
    
    const getPageContent = () => {
        switch (pageSlug) {
            case 'privacy-policy':
                return privacyPolicy;
            case 'disclaimer':
                return disclaimer;
            case 'terms-conditions':
                return termsAndConditions;
            case 'refund-policy':
                return refundPolicy;
            case 'cancellation':
                return cancellationPolicy;
            default:
                return { title: 'Page Not Found', content: [{ type: 'p' as const, text: 'The requested page could not be found.' }] };
        }
    };

    const { title, content } = getPageContent();

    return <LegalPage title={title} content={content} />;
};

export default Legal;
