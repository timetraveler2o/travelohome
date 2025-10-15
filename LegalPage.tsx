import React from 'react';
import { ContentItem } from '../types';

interface LegalPageProps {
    title: string;
    content: ContentItem[];
}

const LegalPage: React.FC<LegalPageProps> = ({ title, content }) => {
    return (
        <div className="bg-white py-16 sm:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                <h1 className="text-4xl font-extrabold text-slate-900 mb-8 pb-4 border-b-2 border-slate-200">{title}</h1>
                <div className="prose prose-lg max-w-none text-slate-600 prose-headings:text-slate-800 prose-h2:font-bold prose-h3:font-semibold prose-a:text-blue-600 hover:prose-a:text-blue-800">
                    {content.map((item, index) => {
                        switch (item.type) {
                            case 'h2':
                                return <h2 key={index} className="text-3xl font-bold mt-10 mb-4">{item.text}</h2>;
                            case 'h3':
                                return <h3 key={index} className="text-2xl font-semibold mt-8 mb-3">{item.text}</h3>;
                            case 'p':
                                return <p key={index} className="mb-4 leading-relaxed">{item.text}</p>;
                            case 'ul':
                                return (
                                    <ul key={index} className="list-disc pl-6 mb-4 space-y-2">
                                        {item.items?.map((li, i) => <li key={i}>{li}</li>)}
                                    </ul>
                                );
                             case 'ol':
                                return (
                                    <ol key={index} className="list-decimal pl-6 mb-4 space-y-2">
                                        {item.items?.map((li, i) => <li key={i}>{li}</li>)}
                                    </ol>
                                );
                            default:
                                return null;
                        }
                    })}
                </div>
            </div>
        </div>
    );
};

export default LegalPage;