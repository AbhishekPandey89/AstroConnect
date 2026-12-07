
import React, { useEffect, useState, useCallback } from "react";
import { useLanguage } from "../../context/LanguageContext";
import "./Panchang.css";

const RAW_BASE_URL = (
    import.meta.env.VITE_API_URL ||
    "https://astroconnect-backend-yig9.onrender.com"
).replace(/\/$/, "");

const API_BASE_URL = RAW_BASE_URL.endsWith("/api")
    ? RAW_BASE_URL
    : `${RAW_BASE_URL}/api`;

const PANCHANG_API_URL = `${API_BASE_URL}/panchang`;

const DEFAULT_LOCATION = {
    lat: 28.6139,
    lon: 77.209,
    name: "Delhi",
};

const TEXT = {
    en: {
        title: "Today's Live Panchang",
        subtitle: "Discover the auspicious details of today's Hindu calendar",
        today: "Today's Panchang",
        date: "Select Date",
        location: "Your Location",
        detecting: "Detecting your location...",
        loading: "Loading Panchang...",
        retry: "Try Again",
        tithi: "Tithi",
        paksha: "Paksha",
        nakshatra: "Nakshatra",
        yoga: "Yoga",
        karana: "Karana",
        vara: "Day",
        moonRashi: "Moon Sign",
        sunRashi: "Sun Sign",
        sunrise: "Sunrise",
        sunset: "Sunset",
        moonrise: "Moonrise",
        moonset: "Moonset",
        lunarMonth: "Lunar Month",
        ayana: "Ayana",
        ritu: "Season",
        dayDuration: "Day Duration",
        ayanamsa: "Ayanamsa",
        dailyDetails: "Astronomical Details",
        timings: "Important Timings",
        specialMuhurat: "Auspicious Muhurat",
        brahma: "Brahma Muhurat",
        pratahSandhya: "Pratah Sandhya",
        vijaya: "Vijaya Muhurat",
        sayahnaSandhya: "Sayahna Sandhya",
        nishita: "Nishita Muhurat",
        rahuKaal: "Rahu Kaal",
        gulikaKaal: "Gulika Kaal",
        yamaganda: "Yamaganda",
        abhijit: "Abhijit Muhurat",
        start: "Start",
        end: "End",
        unavailable: "Not available",
        error: "Unable to load Panchang. Please try again.",
        locationError: "Location unavailable. Showing Panchang for Delhi.",
        locationDetect: "Click to detect your location",
        currentLocation: "Current Location",
    },

    hi: {
        title: "आज का लाइव पंचांग",
        subtitle: "आज के हिंदू पंचांग की महत्वपूर्ण जानकारी जानें",
        today: "आज का पंचांग",
        date: "तिथि चुनें",
        location: "आपका स्थान",
        detecting: "आपका स्थान पता किया जा रहा है...",
        loading: "पंचांग लोड हो रहा है...",
        retry: "दोबारा प्रयास करें",
        tithi: "तिथि",
        paksha: "पक्ष",
        nakshatra: "नक्षत्र",
        yoga: "योग",
        karana: "करण",
        vara: "वार",
        moonRashi: "चंद्र राशि",
        sunRashi: "सूर्य राशि",
        sunrise: "सूर्योदय",
        sunset: "सूर्यास्त",
        moonrise: "चंद्रोदय",
        moonset: "चंद्रास्त",
        lunarMonth: "चंद्र मास",
        ayana: "अयन",
        ritu: "ऋतु",
        dayDuration: "दिन की अवधि",
        ayanamsa: "अयनांश",
        dailyDetails: "खगोलीय विवरण",
        timings: "महत्वपूर्ण समय",
        specialMuhurat: "शुभ मुहूर्त",
        brahma: "ब्रह्म मुहूर्त",
        pratahSandhya: "प्रातः संध्या",
        vijaya: "विजय मुहूर्त",
        sayahnaSandhya: "सायं संध्या",
        nishita: "निशिता मुहूर्त",
        rahuKaal: "राहु काल",
        gulikaKaal: "गुलिक काल",
        yamaganda: "यमगण्ड",
        abhijit: "अभिजीत मुहूर्त",
        start: "प्रारंभ",
        end: "समाप्त",
        unavailable: "उपलब्ध नहीं",
        error: "पंचांग लोड नहीं हो पाया। कृपया दोबारा प्रयास करें।",
        locationError: "लोकेशन उपलब्ध नहीं है। दिल्ली का पंचांग दिखाया जा रहा है।",
        locationDetect: "अपनी लोकेशन पता करने के लिए क्लिक करें",
        currentLocation: "वर्तमान स्थान",
    },

    kn: {
        title: "ಇಂದಿನ ಲೈವ್ ಪಂಚಾಂಗ",
        subtitle: "ಇಂದಿನ ಹಿಂದೂ ಪಂಚಾಂಗದ ಪ್ರಮುಖ ವಿವರಗಳನ್ನು ತಿಳಿಯಿರಿ",
        today: "ಇಂದಿನ ಪಂಚಾಂಗ",
        date: "ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ",
        location: "ನಿಮ್ಮ ಸ್ಥಳ",
        detecting: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪತ್ತೆಹಚ್ಚಲಾಗುತ್ತಿದೆ...",
        loading: "ಪಂಚಾಂಗ ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
        retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
        tithi: "ತಿಥಿ",
        paksha: "ಪಕ್ಷ",
        nakshatra: "ನಕ್ಷತ್ರ",
        yoga: "ಯೋಗ",
        karana: "ಕರಣ",
        vara: "ವಾರ",
        moonRashi: "ಚಂದ್ರ ರಾಶಿ",
        sunRashi: "ಸೂರ್ಯ ರಾಶಿ",
        sunrise: "ಸೂರ್ಯೋದಯ",
        sunset: "ಸೂರ್ಯಾಸ್ತ",
        moonrise: "ಚಂದ್ರೋದಯ",
        moonset: "ಚಂದ್ರಾಸ್ತ",
        lunarMonth: "ಚಾಂದ್ರ ಮಾಸ",
        ayana: "ಅಯನ",
        ritu: "ಋತು",
        dayDuration: "ದಿನದ ಅವಧಿ",
        ayanamsa: "ಅಯನಾಂಶ",
        dailyDetails: "ಖಗೋಳ ವಿವರಗಳು",
        timings: "ಪ್ರಮುಖ ಸಮಯಗಳು",
        specialMuhurat: "ಶುಭ ಮುಹೂರ್ತ",
        brahma: "ಬ್ರಹ್ಮ ಮುಹೂರ್ತ",
        pratahSandhya: "ಪ್ರಾತಃ ಸಂಧ್ಯಾ",
        vijaya: "ವಿಜಯ ಮುಹೂರ್ತ",
        sayahnaSandhya: "ಸಾಯಂ ಸಂಧ್ಯಾ",
        nishita: "ನಿಶಿತ ಮುಹೂರ್ತ",
        rahuKaal: "ರಾಹು ಕಾಲ",
        gulikaKaal: "ಗುಳಿಕ ಕಾಲ",
        yamaganda: "ಯಮಗಂಡ",
        abhijit: "ಅಭಿಜಿತ್ ಮುಹೂರ್ತ",
        start: "ಪ್ರಾರಂಭ",
        end: "ಮುಕ್ತಾಯ",
        unavailable: "ಲಭ್ಯವಿಲ್ಲ",
        error: "ಪಂಚಾಂಗ ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        locationError: "ಸ್ಥಳ ಲಭ್ಯವಿಲ್ಲ. ದೆಹಲಿಯ ಪಂಚಾಂಗ ತೋರಿಸಲಾಗುತ್ತಿದೆ.",
        locationDetect: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
        currentLocation: "ಪ್ರಸ್ತುತ ಸ್ಥಳ",
    },
};

const LOCALES = {
    en: "en-IN",
    hi: "hi-IN",
    kn: "kn-IN",
};

const PANCHANG_TRANSLATIONS = {
    hi: {
        tithi: {
            Pratipada: "प्रतिपदा",
            Dwitiya: "द्वितीया",
            Tritiya: "तृतीया",
            Chaturthi: "चतुर्थी",
            Panchami: "पंचमी",
            Shashthi: "षष्ठी",
            Saptami: "सप्तमी",
            Ashtami: "अष्टमी",
            Navami: "नवमी",
            Dashami: "दशमी",
            Ekadashi: "एकादशी",
            Dwadashi: "द्वादशी",
            Trayodashi: "त्रयोदशी",
            Chaturdashi: "चतुर्दशी",
            Purnima: "पूर्णिमा",
            Amavasya: "अमावस्या",
        },
        paksha: {
            Shukla: "शुक्ल",
            Krishna: "कृष्ण",
        },
        nakshatra: {
            Ashwini: "अश्विनी",
            Bharani: "भरणी",
            Krittika: "कृत्तिका",
            Rohini: "रोहिणी",
            Mrigashira: "मृगशिरा",
            Ardra: "आर्द्रा",
            Punarvasu: "पुनर्वसु",
            Pushya: "पुष्य",
            Ashlesha: "आश्लेषा",
            Magha: "मघा",
            "Purva Phalguni": "पूर्वा फाल्गुनी",
            "Uttara Phalguni": "उत्तरा फाल्गुनी",
            Hasta: "हस्त",
            Chitra: "चित्रा",
            Swati: "स्वाती",
            Vishakha: "विशाखा",
            Anuradha: "अनुराधा",
            Jyeshtha: "ज्येष्ठा",
            Mula: "मूल",
            "Purva Ashadha": "पूर्वाषाढ़ा",
            "Uttara Ashadha": "उत्तराषाढ़ा",
            Shravana: "श्रवण",
            Dhanishta: "धनिष्ठा",
            Shatabhisha: "शतभिषा",
            "Purva Bhadrapada": "पूर्वाभाद्रपद",
            "Uttara Bhadrapada": "उत्तराभाद्रपद",
            Revati: "रेवती",
        },
        yoga: {
            Vishkambha: "विष्कम्भ",
            Priti: "प्रीति",
            Ayushman: "आयुष्मान",
            Saubhagya: "सौभाग्य",
            Shobhana: "शोभन",
            Atiganda: "अतिगण्ड",
            Sukarma: "सुकर्मा",
            Dhriti: "धृति",
            Shoola: "शूल",
            Ganda: "गण्ड",
            Vriddhi: "वृद्धि",
            Dhruva: "ध्रुव",
            Vyaghata: "व्याघात",
            Harshana: "हर्षण",
            Vajra: "वज्र",
            Siddhi: "सिद्धि",
            Vyatipata: "व्यतीपात",
            Variyana: "वरीयान",
            Parigha: "परिघ",
            Shiva: "शिव",
            Siddha: "सिद्ध",
            Sadhya: "साध्य",
            Shubha: "शुभ",
            Shukla: "शुक्ल",
            Brahma: "ब्रह्म",
            Indra: "इन्द्र",
            Vaidhriti: "वैधृति",
        },
        karana: {
            Bava: "बव",
            Balava: "बालव",
            Kaulava: "कौलव",
            Taitila: "तैतिल",
            Gara: "गर",
            Garaja: "गरज",
            Vanija: "वणिज",
            Vishti: "विष्टि",
            Bhadra: "भद्रा",
            Shakuni: "शकुनि",
            Chatushpada: "चतुष्पद",
            Naga: "नाग",
            Kimstughna: "किंस्तुघ्न",
        },
        day: {
            Sunday: "रविवार",
            Monday: "सोमवार",
            Tuesday: "मंगलवार",
            Wednesday: "बुधवार",
            Thursday: "गुरुवार",
            Friday: "शुक्रवार",
            Saturday: "शनिवार",
        },
        rashi: {
            Aries: "मेष",
            Taurus: "वृषभ",
            Gemini: "मिथुन",
            Cancer: "कर्क",
            Leo: "सिंह",
            Virgo: "कन्या",
            Libra: "तुला",
            Scorpio: "वृश्चिक",
            Sagittarius: "धनु",
            Capricorn: "मकर",
            Aquarius: "कुंभ",
            Pisces: "मीन",
        },
        lunarMonth: {
            Chaitra: "चैत्र",
            Vaishakha: "वैशाख",
            Jyeshtha: "ज्येष्ठ",
            Ashadha: "आषाढ़",
            Shravana: "श्रावण",
            Bhadrapada: "भाद्रपद",
            Ashwin: "आश्विन",
            Kartika: "कार्तिक",
            Margashirsha: "मार्गशीर्ष",
            Pausha: "पौष",
            Magha: "माघ",
            Phalguna: "फाल्गुन",
        },
        ayana: {
            Uttarayana: "उत्तरायण",
            Dakshinayana: "दक्षिणायन",
        },
        ritu: {
            Vasanta: "वसंत",
            Grishma: "ग्रीष्म",
            Varsha: "वर्षा",
            Sharad: "शरद",
            Hemanta: "हेमंत",
            Shishira: "शिशिर",
            Autumn: "शरद ऋतु",
            "Pre-winter": "हेमंत ऋतु",
        },
    },

    kn: {
        tithi: {
            Pratipada: "ಪ್ರತಿಪದೆ",
            Dwitiya: "ದ್ವಿತೀಯಾ",
            Tritiya: "ತೃತೀಯಾ",
            Chaturthi: "ಚತುರ್ಥಿ",
            Panchami: "ಪಂಚಮಿ",
            Shashthi: "ಷಷ್ಠಿ",
            Saptami: "ಸಪ್ತಮಿ",
            Ashtami: "ಅಷ್ಟಮಿ",
            Navami: "ನವಮಿ",
            Dashami: "ದಶಮಿ",
            Ekadashi: "ಏಕಾದಶಿ",
            Dwadashi: "ದ್ವಾದಶಿ",
            Trayodashi: "ತ್ರಯೋದಶಿ",
            Chaturdashi: "ಚತುರ್ದಶಿ",
            Purnima: "ಪೂರ್ಣಿಮೆ",
            Amavasya: "ಅಮಾವಾಸ್ಯೆ",
        },
        paksha: {
            Shukla: "ಶುಕ್ಲ",
            Krishna: "ಕೃಷ್ಣ",
        },
        nakshatra: {
            Ashwini: "ಅಶ್ವಿನಿ",
            Bharani: "ಭರಣಿ",
            Krittika: "ಕೃತ್ತಿಕಾ",
            Rohini: "ರೋಹಿಣಿ",
            Mrigashira: "ಮೃಗಶಿರ",
            Ardra: "ಆರ್ದ್ರ",
            Punarvasu: "ಪುನರ್ವಸು",
            Pushya: "ಪುಷ್ಯ",
            Ashlesha: "ಆಶ್ಲೇಷಾ",
            Magha: "ಮಘಾ",
            "Purva Phalguni": "ಪೂರ್ವ ಫಲ್ಗುಣಿ",
            "Uttara Phalguni": "ಉತ್ತರ ಫಲ್ಗುಣಿ",
            Hasta: "ಹಸ್ತ",
            Chitra: "ಚಿತ್ರಾ",
            Swati: "ಸ್ವಾತಿ",
            Vishakha: "ವಿಶಾಖಾ",
            Anuradha: "ಅನುರಾಧಾ",
            Jyeshtha: "ಜ್ಯೇಷ್ಠಾ",
            Mula: "ಮೂಲ",
            "Purva Ashadha": "ಪೂರ್ವಾಷಾಢ",
            "Uttara Ashadha": "ಉತ್ತರಾಷಾಢ",
            Shravana: "ಶ್ರವಣ",
            Dhanishta: "ಧನಿಷ್ಠಾ",
            Shatabhisha: "ಶತಭಿಷಾ",
            "Purva Bhadrapada": "ಪೂರ್ವಭಾದ್ರಪದ",
            "Uttara Bhadrapada": "ಉತ್ತರಭಾದ್ರಪದ",
            Revati: "ರೇವತಿ",
        },
        yoga: {
            Vishkambha: "ವಿಷ್ಕಂಭ",
            Priti: "ಪ್ರೀತಿ",
            Ayushman: "ಆಯುಷ್ಮಾನ್",
            Saubhagya: "ಸೌಭಾಗ್ಯ",
            Shobhana: "ಶೋಭನ",
            Atiganda: "ಅತಿಗಂಡ",
            Sukarma: "ಸುಕರ್ಮ",
            Dhriti: "ಧೃತಿ",
            Shoola: "ಶೂಲ",
            Ganda: "ಗಂಡ",
            Vriddhi: "ವೃದ್ಧಿ",
            Dhruva: "ಧ್ರುವ",
            Vyaghata: "ವ್ಯಾಘಾತ",
            Harshana: "ಹರ್ಷಣ",
            Vajra: "ವಜ್ರ",
            Siddhi: "ಸಿದ್ಧಿ",
            Vyatipata: "ವ್ಯತಿಪಾತ",
            Variyana: "ವರಿಯಾನ್",
            Parigha: "ಪರಿಘ",
            Shiva: "ಶಿವ",
            Siddha: "ಸಿದ್ಧ",
            Sadhya: "ಸಾಧ್ಯ",
            Shubha: "ಶುಭ",
            Shukla: "ಶುಕ್ಲ",
            Brahma: "ಬ್ರಹ್ಮ",
            Indra: "ಇಂದ್ರ",
            Vaidhriti: "ವೈಧೃತಿ",
        },
        karana: {
            Bava: "ಬವ",
            Balava: "ಬಾಲವ",
            Kaulava: "ಕೌಲವ",
            Taitila: "ತೈತಿಲ",
            Gara: "ಗರ",
            Garaja: "ಗರಜ",
            Vanija: "ವಣಿಜ",
            Vishti: "ವಿಷ್ಟಿ",
            Bhadra: "ಭದ್ರಾ",
            Shakuni: "ಶಕುಣಿ",
            Chatushpada: "ಚತುಷ್ಪಾದ",
            Naga: "ನಾಗ",
            Kimstughna: "ಕಿಂಸ್ತುಘ್ನ",
        },
        day: {
            Sunday: "ಭಾನುವಾರ",
            Monday: "ಸೋಮವಾರ",
            Tuesday: "ಮಂಗಳವಾರ",
            Wednesday: "ಬುಧವಾರ",
            Thursday: "ಗುರುವಾರ",
            Friday: "ಶುಕ್ರವಾರ",
            Saturday: "ಶನಿವಾರ",
        },
        rashi: {
            Aries: "ಮೇಷ",
            Taurus: "ವೃಷಭ",
            Gemini: "ಮಿಥುನ",
            Cancer: "ಕರ್ಕಾಟಕ",
            Leo: "ಸಿಂಹ",
            Virgo: "ಕನ್ಯಾ",
            Libra: "ತುಲಾ",
            Scorpio: "ವೃಶ್ಚಿಕ",
            Sagittarius: "ಧನು",
            Capricorn: "ಮಕರ",
            Aquarius: "ಕುಂಭ",
            Pisces: "ಮೀನ",
        },
        lunarMonth: {
            Chaitra: "ಚೈತ್ರ",
            Vaishakha: "ವೈಶಾಖ",
            Jyeshtha: "ಜ್ಯೇಷ್ಠ",
            Ashadha: "ಆಷಾಢ",
            Shravana: "ಶ್ರಾವಣ",
            Bhadrapada: "ಭಾದ್ರಪದ",
            Ashwin: "ಆಶ್ವಯುಜ",
            Kartika: "ಕಾರ್ತಿಕ",
            Margashirsha: "ಮಾರ್ಗಶಿರ",
            Pausha: "ಪುಷ್ಯ",
            Magha: "ಮಾಘ",
            Phalguna: "ಫಾಲ್ಗುಣ",
        },
        ayana: {
            Uttarayana: "ಉತ್ತರಾಯಣ",
            Dakshinayana: "ದಕ್ಷಿಣಾಯಣ",
        },
        ritu: {
            Vasanta: "ವಸಂತ",
            Grishma: "ಗ್ರೀಷ್ಮ",
            Varsha: "ವರ್ಷಾ",
            Sharad: "ಶರದ್",
            Hemanta: "ಹೇಮಂತ",
            Shishira: "ಶಿಶಿರ",
            Autumn: "ಶರದ್ ಋತು",
            "Pre-winter": "ಹೇಮಂತ ಋತು",
        },
    },
};

const getLocalDate = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

// Safely extract plain text from API values.
const getValue = (value) => {
    if (value === null || value === undefined || value === "") {
        return "—";
    }

    if (typeof value === "object") {
        if (Array.isArray(value)) return "—";

        const result =
            value.en ||
            value.name ||
            value.value ||
            value.label ||
            value.amanta ||
            "";

        return typeof result === "string" || typeof result === "number"
            ? String(result)
            : "—";
    }

    return String(value);
};

const getLocalizedApiValue = (value, language, type) => {
    if (value === null || value === undefined || value === "") {
        return "—";
    }

    let englishValue = "";

    if (typeof value === "object" && !Array.isArray(value)) {
        englishValue =
            value.en ||
            value.name ||
            value.value ||
            value.label ||
            value.amanta ||
            "";
    } else if (typeof value === "string" || typeof value === "number") {
        englishValue = String(value);
    }

    if (!englishValue) return "—";

    if (language === "en") {
        return englishValue;
    }

    const translations = PANCHANG_TRANSLATIONS?.[language]?.[type];
    const translated = translations?.[englishValue];

    return typeof translated === "string"
        ? translated
        : englishValue;
};

const formatTime = (value, language = "en") => {
    if (!value) return "—";

    if (typeof value === "object") {
        value = value.time || value.value || value.local || value.name;
    }

    if (!value) return "—";

    const date = new Date(value);

    if (
        typeof value === "string" &&
        !Number.isNaN(date.getTime()) &&
        (value.includes("T") || value.includes("Z"))
    ) {
        return date.toLocaleTimeString(LOCALES[language] || "en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });
    }

    return String(value);
};

const getPeriod = (period, ui, language) => {
    if (!period) return ui.unavailable;

    const start = formatTime(period.start, language);
    const end = formatTime(period.end, language);

    if (start === "—" && end === "—") {
        return ui.unavailable;
    }

    return `${start} - ${end}`;
};

const getDateDisplay = (date, language) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
        LOCALES[language] || "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        }
    );
};

const PanchangCard = ({ icon, title, value }) => (
    <div className="panchang-card">
        <span className="panchang-card-icon">{icon}</span>
        <div className="panchang-card-content">
            <p>{title}</p>
            <h3>{value || "—"}</h3>
        </div>
    </div>
);

const Panchang = () => {
    const { language } = useLanguage();
    const activeLanguage = ["en", "hi", "kn"].includes(language)
        ? language
        : "en";

    const ui = TEXT[activeLanguage];

    const [selectedDate, setSelectedDate] = useState(getLocalDate());
    const [location, setLocation] = useState(DEFAULT_LOCATION);
    const [locationMessage, setLocationMessage] = useState("");
    const [panchang, setPanchang] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadPanchang = useCallback(async (currentLocation, date) => {
        try {
            setLoading(true);
            setError("");

            const params = new URLSearchParams({
                date,
                lat: String(currentLocation.lat),
                lon: String(currentLocation.lon),
            });

            const response = await fetch(
                `${PANCHANG_API_URL}?${params.toString()}`
            );

            const result = await response.json();

            if (!response.ok || result.success === false) {
                throw new Error(result.message || ui.error);
            }

            const data = result.data ?? result;
            console.log("PANCHANG ACTUAL API DATA:", data);

            setPanchang(data.panchang ?? data);
        } catch (err) {
            console.error("Panchang API Error:", err);
            setError(err.message || ui.error);
            setPanchang(null);
        } finally {
            setLoading(false);
        }
    }, [ui.error]);

    const requestLocation = useCallback(() => {
        if (!navigator.geolocation) {
            setLocation(DEFAULT_LOCATION);
            setLocationMessage(ui.locationError);
            return;
        }

        setLocationMessage(ui.detecting);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const currentLocation = {
                    lat: position.coords.latitude,
                    lon: position.coords.longitude,
                    name: ui.currentLocation,
                };

                setLocation(currentLocation);
                setLocationMessage("");
            },
            (geoError) => {
                console.error("Location Error:", geoError);

                setLocation(DEFAULT_LOCATION);
                setLocationMessage(ui.locationError);
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0,
            }
        );
    }, [ui.currentLocation, ui.locationError, ui.detecting]);

    useEffect(() => {
        requestLocation();
    }, [requestLocation]);

    useEffect(() => {
        loadPanchang(location, selectedDate);
    }, [location, selectedDate, loadPanchang]);

    const details = [
        {
            key: "sunrise",
            icon: "🌅",
            title: ui.sunrise,
            value: panchang?.sunrise,
        },
        {
            key: "sunset",
            icon: "🌇",
            title: ui.sunset,
            value: panchang?.sunset,
        },
        {
            key: "moonrise",
            icon: "🌙",
            title: ui.moonrise,
            value: panchang?.moonrise,
        },
        {
            key: "moonset",
            icon: "🌘",
            title: ui.moonset,
            value: panchang?.moonset,
        },
        {
            key: "lunarMonth",
            icon: "📅",
            title: ui.lunarMonth,
            value: panchang?.lunarMonth?.amanta || panchang?.lunarMonth,
            type: "lunarMonth",
        },
        {
            key: "ayana",
            icon: "☀️",
            title: ui.ayana,
            value: panchang?.ayana,
            type: "ayana",
        },
        {
            key: "ritu",
            icon: "🍂",
            title: ui.ritu,
            value: panchang?.ritu?.en || panchang?.ritu,
            type: "ritu",
        },
        {
            key: "dayDuration",
            icon: "⏳",
            title: ui.dayDuration,
            value: panchang?.dayDuration,
        },
        {
            key: "ayanamsa",
            icon: "✨",
            title: ui.ayanamsa,
            value: panchang?.ayanamsa,
        },
    ];

    const timings = [
        {
            title: ui.rahuKaal,
            value:
                panchang?.rahuKaal ||
                panchang?.rahukal ||
                panchang?.rahuKalam,
        },
        {
            title: ui.gulikaKaal,
            value:
                panchang?.gulikaKaal ||
                panchang?.gulikKaal ||
                panchang?.gulika,
        },
        {
            title: ui.yamaganda,
            value:
                panchang?.yamaganda ||
                panchang?.yamaGanda ||
                panchang?.yamaGandam,
        },
        {
            title: ui.abhijit,
            value:
                panchang?.abhijit ||
                panchang?.abhijitMuhurat,
        },
    ];

    const specialMuhurat = [
        { key: "brahma", title: ui.brahma },
        { key: "pratahSandhya", title: ui.pratahSandhya },
        { key: "vijaya", title: ui.vijaya },
        { key: "sayahnaSandhya", title: ui.sayahnaSandhya },
        { key: "nishita", title: ui.nishita },
    ];

    return (
        <section className="panchang-section" id="daily-panchang">
            <div className="panchang-container">

                <div className="panchang-header">
                    <span className="panchang-label">{ui.today}</span>

                    <h2>{ui.title}</h2>
                    <p>{ui.subtitle}</p>

                    <div className="panchang-date-location">
                        <div>
                            <label htmlFor="panchang-date">{ui.date}</label>
                            <input
                                id="panchang-date"
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                max="2099-12-31"
                            />
                        </div>

                        <button
                            type="button"
                            className="panchang-location"
                            onClick={requestLocation}
                            title={ui.locationDetect}
                            aria-label={ui.locationDetect}
                        >
                            <span className="panchang-location-pin">📍</span>

                            <div className="panchang-location-info">
                                <small>{ui.location}</small>
                                <strong>{location.name}</strong>

                                <small className="panchang-coordinates">
                                    {location.lat.toFixed(4)}, {location.lon.toFixed(4)}
                                </small>

                                <small className="panchang-location-action">
                                    {ui.locationDetect}
                                </small>
                            </div>

                            <span className="panchang-location-refresh">↻</span>
                        </button>
                    </div>

                    {locationMessage && (
                        <p className="panchang-location-message">
                            {locationMessage}
                        </p>
                    )}

                    <p className="panchang-selected-date">
                        {getDateDisplay(selectedDate, activeLanguage)}
                    </p>
                </div>

                {loading && (
                    <div className="panchang-state">
                        <div className="panchang-loader"></div>
                        <p>{ui.loading}</p>
                    </div>
                )}

                {!loading && error && (
                    <div className="panchang-state panchang-error">
                        <p>{error}</p>
                        <button
                            type="button"
                            onClick={() => loadPanchang(location, selectedDate)}
                        >
                            {ui.retry}
                        </button>
                    </div>
                )}

                {!loading && !error && panchang && (
                    <>
                        <div className="panchang-main-grid">
                            <PanchangCard
                                icon="🌙"
                                title={ui.tithi}
                                value={getLocalizedApiValue(
                                    panchang?.tithi?.name,
                                    activeLanguage,
                                    "tithi"
                                )}
                            />

                            <PanchangCard
                                icon="🌓"
                                title={ui.paksha}
                                value={getLocalizedApiValue(
                                    panchang?.tithi?.paksha,
                                    activeLanguage,
                                    "paksha"
                                )}
                            />

                            <PanchangCard
                                icon="⭐"
                                title={ui.nakshatra}
                                value={getLocalizedApiValue(
                                    panchang?.nakshatra?.name,
                                    activeLanguage,
                                    "nakshatra"
                                )}
                            />

                            <PanchangCard
                                icon="🔱"
                                title={ui.yoga}
                                value={getLocalizedApiValue(
                                    panchang?.yoga?.name,
                                    activeLanguage,
                                    "yoga"
                                )}
                            />

                            <PanchangCard
                                icon="🪔"
                                title={ui.karana}
                                value={getLocalizedApiValue(
                                    panchang?.karana?.name,
                                    activeLanguage,
                                    "karana"
                                )}
                            />

                            <PanchangCard
                                icon="📆"
                                title={ui.vara}
                                value={getLocalizedApiValue(
                                    panchang?.vara,
                                    activeLanguage,
                                    "day"
                                )}
                            />

                            <PanchangCard
                                icon="🌙"
                                title={ui.moonRashi}
                                value={getLocalizedApiValue(
                                    panchang?.moonRashi,
                                    activeLanguage,
                                    "rashi"
                                )}
                            />

                            <PanchangCard
                                icon="☀️"
                                title={ui.sunRashi}
                                value={getLocalizedApiValue(
                                    panchang?.sunRashi,
                                    activeLanguage,
                                    "rashi"
                                )}
                            />
                        </div>

                        <div className="panchang-details">
                            <h3>{ui.dailyDetails}</h3>

                            <div className="panchang-details-grid">
                                {details.map((item) => (
                                    <div className="panchang-detail-card" key={item.key}>
                                        <span>{item.icon}</span>
                                        <div>
                                            <p>{item.title}</p>
                                            <strong>
                                                {[
                                                    "sunrise",
                                                    "sunset",
                                                    "moonrise",
                                                    "moonset",
                                                ].includes(item.key)
                                                    ? formatTime(item.value, activeLanguage)
                                                    : item.type
                                                        ? getLocalizedApiValue(
                                                            item.value,
                                                            activeLanguage,
                                                            item.type
                                                        )
                                                        : getValue(item.value)}
                                            </strong>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="panchang-details">
                            <h3>{ui.timings}</h3>

                            <div className="panchang-details-grid">
                                {timings.map((item) => (
                                    <div
                                        className="panchang-detail-card"
                                        key={item.title}
                                    >
                                        <span>⏰</span>
                                        <div>
                                            <p>{item.title}</p>
                                            <strong>
                                                {getPeriod(item.value, ui, activeLanguage)}
                                            </strong>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="panchang-details">
                            <h3>{ui.specialMuhurat}</h3>

                            <div className="panchang-details-grid">
                                {specialMuhurat.map((item) => (
                                    <div
                                        className="panchang-detail-card"
                                        key={item.key}
                                    >
                                        <span>🙏</span>
                                        <div>
                                            <p>{item.title}</p>
                                            <strong>
                                                {getPeriod(
                                                    panchang?.muhurat?.[item.key],
                                                    ui,
                                                    activeLanguage
                                                )}
                                            </strong>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};

export default Panchang;
