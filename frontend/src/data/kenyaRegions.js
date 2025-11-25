/**
 * ==========================================
 * KENYA REGIONS AND COUNTIES DATA
 * ==========================================
 * Data structure for Kenya's 8 regions and 47 counties
 * ==========================================
 */

export const kenyaRegions = {
    coast: {
        name: 'Coast Region',
        emoji: '🌊',
        counties: [
            'Mombasa',
            'Kwale',
            'Kilifi',
            'Tana River',
            'Lamu',
            'Taita-Taveta'
        ]
    },
    northEastern: {
        name: 'North Eastern Region',
        emoji: '🏜️',
        counties: [
            'Garissa',
            'Wajir',
            'Mandera'
        ]
    },
    eastern: {
        name: 'Eastern Region',
        emoji: '⛰️',
        counties: [
            'Marsabit',
            'Isiolo',
            'Meru',
            'Tharaka-Nithi',
            'Embu',
            'Kitui',
            'Machakos',
            'Makueni'
        ]
    },
    central: {
        name: 'Central Region',
        emoji: '🌿',
        counties: [
            'Nyandarua',
            'Nyeri',
            'Kirinyaga',
            'Murang\'a',
            'Kiambu'
        ]
    },
    riftValley: {
        name: 'Rift Valley Region',
        emoji: '🏞️',
        counties: [
            'Turkana',
            'West Pokot',
            'Samburu',
            'Trans Nzoia',
            'Uasin Gishu',
            'Elgeyo-Marakwet',
            'Nandi',
            'Baringo',
            'Laikipia',
            'Nakuru',
            'Narok',
            'Kajiado',
            'Kericho',
            'Bomet'
        ]
    },
    western: {
        name: 'Western Region',
        emoji: '🌧️',
        counties: [
            'Kakamega',
            'Vihiga',
            'Bungoma',
            'Busia'
        ]
    },
    nyanza: {
        name: 'Nyanza Region',
        emoji: '🌊',
        counties: [
            'Siaya',
            'Kisumu',
            'Homa Bay',
            'Migori',
            'Kisii',
            'Nyamira'
        ]
    },
    nairobi: {
        name: 'Nairobi Region',
        emoji: '🏙️',
        counties: [
            'Nairobi City'
        ]
    }
};

/**
 * Get all regions as an array
 */
export const getRegions = () => {
    return Object.keys(kenyaRegions).map(key => ({
        id: key,
        name: kenyaRegions[key].name,
        emoji: kenyaRegions[key].emoji
    }));
};

/**
 * Get counties for a specific region
 */
export const getCountiesByRegion = (regionId) => {
    if (!regionId || !kenyaRegions[regionId]) {
        return [];
    }
    return kenyaRegions[regionId].counties;
};

/**
 * Get region name by ID
 */
export const getRegionName = (regionId) => {
    if (!regionId || !kenyaRegions[regionId]) {
        return '';
    }
    return kenyaRegions[regionId].name;
};

