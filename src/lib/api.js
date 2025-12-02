import axios from "axios";

// Base URL configuration - fallback to provided backend URL
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://life-line-be.onrender.com";

// Create axios instance with default configuration
const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 30000, // 30 seconds timeout
});

// Request interceptor for logging (optional)
apiClient.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
    (response) => {
        // Check if response is HTML (error page) instead of JSON
        const contentType = response.headers['content-type'] || '';
        if (contentType.includes('text/html')) {
            throw new Error('Received HTML response instead of JSON. Check API endpoint.');
        }
        return response;
    },
    (error) => {
        // Handle HTML error responses
        if (error.response?.data && typeof error.response.data === 'string' && error.response.data.includes('<!DOCTYPE')) {
            const errorMsg = error.response.data.match(/<pre>(.*?)<\/pre>/)?.[1] || 'API endpoint not found';
            console.error("API Error:", errorMsg);
            error.message = errorMsg;
        } else {
            console.error("API Error:", error.response?.data || error.message);
        }
        return Promise.reject(error);
    }
);

// API endpoint paths - can be customized via environment variables
const ENDPOINTS = {
    videos: process.env.NEXT_PUBLIC_API_VIDEOS_ENDPOINT || "/videos",
    pressReleases: process.env.NEXT_PUBLIC_API_PRESS_RELEASES_ENDPOINT || "/press-releases",
    gallery: process.env.NEXT_PUBLIC_API_GALLERY_ENDPOINT || "/gallery",
};

// Helper function to try multiple endpoint variations
const tryEndpoint = async (endpoints) => {
    const endpointList = Array.isArray(endpoints) ? endpoints : [endpoints];
    let lastError = null;
    
    for (const endpoint of endpointList) {
        try {
            console.log(`Attempting to fetch from endpoint: ${BASE_URL}${endpoint}`);
            const response = await apiClient.get(endpoint);
            
            // Log successful response structure
            console.log(`Successfully fetched from ${endpoint}:`, {
                status: response.status,
                dataType: typeof response.data,
                isArray: Array.isArray(response.data),
                dataKeys: response.data && typeof response.data === 'object' ? Object.keys(response.data) : null,
            });
            
            return response.data;
        } catch (error) {
            console.log(`Failed to fetch from ${endpoint}:`, error.response?.status, error.message);
            lastError = error;
            // Continue to next endpoint
            continue;
        }
    }
    
    // If all endpoints failed, throw the last error
    console.error("All endpoints failed. Last error:", lastError);
    throw lastError;
};

// API functions
export const api = {
    // Videos API - tries multiple endpoint variations
    getVideos: async () => {
        try {
            const response = await tryEndpoint([
                "/api/videos",
                "/api/videos",
                ENDPOINTS.videos,
                "/videos",
            ]);
            return response;
        } catch (error) {
            console.error("Error fetching videos:", error);
            // Provide more helpful error message
            if (error.message && error.message.includes("Cannot GET")) {
                throw new Error(`API endpoint not found. Tried: /api/videos, /api/video, /videos. Please check your backend API routes.`);
            }
            throw error;
        }
    },

    // Press Releases API - tries multiple endpoint variations
    getPressReleases: async () => {
        try {
            const response = await tryEndpoint([
                "/api/press-releases",
                "/api/press-release",
                ENDPOINTS.pressReleases,
                "/press-releases",
                "/press-release",
            ]);
            return response;
        } catch (error) {
            console.error("Error fetching press releases:", error);
            if (error.message && error.message.includes("Cannot GET")) {
                throw new Error(`API endpoint not found. Tried: /api/press-releases, /api/press-release, /press-releases. Please check your backend API routes.`);
            }
            throw error;
        }
    },

    // Gallery API - tries multiple endpoint variations
    getGallery: async () => {
        try {
            const response = await tryEndpoint([
                "/api/gallery",
                ENDPOINTS.gallery,
                "/gallery",
            ]);
            return response;
        } catch (error) {
            console.error("Error fetching gallery:", error);
            if (error.message && error.message.includes("Cannot GET")) {
                throw new Error(`API endpoint not found. Tried: /api/gallery, /api/galleries, /gallery. Please check your backend API routes.`);
            }
            throw error;
        }
    },

    // Contact API - submit contact form
    submitContact: async (contactData) => {
        try {
            const endpointList = [
                "/api/contact",
                "/contact",
                "/api/contacts",
            ];
            
            let lastError = null;
            
            for (const endpoint of endpointList) {
                try {
                    console.log(`Attempting to post to endpoint: ${BASE_URL}${endpoint}`);
                    const response = await apiClient.post(endpoint, contactData);
                    console.log(`Successfully posted to ${endpoint}:`, {
                        status: response.status,
                        data: response.data,
                    });
                    return response.data;
                } catch (error) {
                    console.log(`Failed to post to ${endpoint}:`, error.response?.status, error.message);
                    lastError = error;
                    continue;
                }
            }
            
            throw lastError || new Error("All contact endpoints failed");
        } catch (error) {
            console.error("Error submitting contact form:", error);
            throw error;
        }
    },
};

export default apiClient;

