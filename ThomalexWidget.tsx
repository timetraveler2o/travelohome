import React, { useEffect } from 'react';

const ThomalexWidget: React.FC = () => {
    useEffect(() => {
        const scriptId = 'thomalex-integration-script';
        
        // Prevent adding the script multiple times
        if (document.getElementById(scriptId)) {
            return;
        }

        const script = document.createElement('script');
        script.id = scriptId;
        script.src = 'https://explorewisely.resvoyage.com/scripts/thomalex-integration.js';
        script.async = true;
        document.body.appendChild(script);

        return () => {
            // Cleanup the script when the component unmounts to avoid side-effects
            const existingScript = document.getElementById(scriptId);
            if (existingScript) {
                document.body.removeChild(existingScript);
            }
        };
    }, []);

    return (
        <div 
            id="thomalex-widget"
            data-widget="https://explorewisely.resvoyage.com/widget/index?widgetId=229fc4d2-6164-499b-b0f5-124524cbf7af&lang="
            className="rounded-2xl overflow-hidden shadow-2xl border border-slate-300 w-full bg-white animate-slide-in-up"
            style={{ height: '500px' }}
        >
        </div>
    );
};

export default ThomalexWidget;