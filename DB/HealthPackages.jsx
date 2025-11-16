// src/data/healthPackages.js

const healthPackages = {
    'General Wellness': [
        {
            title: 'Serology Profile',
            TestsAndComp: ['4 Tests', '7 Components'],
            price: 1600,
            fasting: 'Yes',
            gender: 'Any',
            ageRange: '18-35',
            testDetails: [
                {
                    name: 'HBsAg',
                    department: 'SEROLOGY',
                    reportTime: 0,
                    preparation: 'No special preparation',
                    serviceKey: 'HBsAg (Hepatitis B surface Antigen) ECLIA',
                },
                {
                    name: 'HCV',
                    department: 'SEROLOGY',
                    reportTime: 1,
                    preparation: 'No fasting required',
                    serviceKey: 'HCV Antibody Test',
                },
                {
                    name: 'HIV I & II',
                    department: 'SEROLOGY',
                    reportTime: 1,
                    preparation: 'No special preparation',
                    serviceKey: 'HIV I/II Rapid Test',
                },
                {
                    name: 'VDRL/RPR - Rapid Test',
                    department: 'SEROLOGY',
                    reportTime: 1,
                    preparation: 'No special preparation',
                    serviceKey: 'VDRL RPR Test',
                },
            ],
        },
        {
            title: 'Master Health Check up',
            TestsAndComp: ['15 Tests', '88 Components'],
            price: 3500,
            fasting: 'Yes',
            gender: 'Any',
            ageRange: '18-35',
            testDetails: [
                {
                    name: 'CBC',
                    department: 'HEMATOLOGY',
                    reportTime: 1,
                    preparation: 'No special preparation',
                    serviceKey: 'Complete Blood Count',
                },
                {
                    name: 'Lipid Profile',
                    department: 'BIOCHEMISTRY',
                    reportTime: 1,
                    preparation: '12-hour fasting recommended',
                    serviceKey: 'Lipid Panel',
                },
                {
                    name: 'Liver Function Test',
                    department: 'BIOCHEMISTRY',
                    reportTime: 1,
                    preparation: 'Fasting preferred',
                    serviceKey: 'LFT',
                },
            ],
        },
        {
            title: 'Executive Health Check Up',
            TestsAndComp: ['17 Tests', '95 Components'],
            price: 5000,
            fasting: 'Yes',
            gender: 'Any',
            ageRange: '18-35',
            testDetails: [],
        },
        {
            title: 'Master Health Check up, Blood',
            TestsAndComp: ['12 Tests', '75 Components'],
            price: 1900,
            fasting: 'Yes',
            gender: 'Any',
            ageRange: '18-35',
            testDetails: [],
        },
        {
            title: 'Full Body Platinum Package (Blood)',
            TestsAndComp: ['15 Tests', '87 Components'],
            price: 4000,
            fasting: 'Yes',
            gender: 'Any',
            ageRange: '18-35',
            testDetails: [],
        },
        {
            title: 'Full Body Platinum Package (Male)',
            TestsAndComp: ['21 Tests', '93 Components'],
            price: 6900,
            fasting: 'Yes',
            gender: 'Any',
            ageRange: '18-35',
            testDetails: [],
        },
    ],

    // Other categories truncated for brevity

};

export const getCardsForCategory = (category) => {
    return healthPackages[category] || [];
};

export default healthPackages;
